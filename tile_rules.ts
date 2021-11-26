"use strict";

//# sourceMappingURL=tiles_rules.js.map
let mouseButtonsDown: number = 0

interface IDrawable {
    draw(ctxt: CanvasRenderingContext2D, cellX: number, cellY: number): {width: number, height: number};
}

abstract class Cell implements IDrawable {

    abstract draw(ctxt: CanvasRenderingContext2D, cellX: number, cellY: number);

    contentEquals(anotherCell: Cell): boolean {
        if (anotherCell['fillColour'] !== undefined && this['fillColour'] !== undefined) {
            return anotherCell['fillColour'] === this['fillColour'];
        }
        else {
            // TODO: Insert pixel comparison here?
            throw "Pixel cell comparison not implemented yet"
        }
    }

};

class RectCell extends Cell implements IDrawable {
    constructor(public borderColour: string = "#CCCCCC",
                public fillColour: string = "white") {
        super();
    };

    public draw(ctxt: CanvasRenderingContext2D, cellX: number, cellY: number) {
        ctxt.fillStyle = this.fillColour;
        let pX = cellX * cellWidth;
        let pY = cellY * cellHeight;
        ctxt.fillRect(pX + 1, pY + 1, cellWidth - 2, cellHeight - 2);
        ctxt.lineCap = "butt";
        ctxt.lineJoin = "miter";
        ctxt.strokeStyle = this.borderColour;
        ctxt.strokeRect(pX, pY, cellWidth - 1, cellHeight - 1);
        return {width: 1, height: 1};
    };

}

class IconCell extends Cell {
    constructor(public borderColour: string, public image: HTMLImageElement) {
        super();
    }

    public draw(ctxt: CanvasRenderingContext2D, cellX: number, cellY: number) {
        let pX = cellX * cellWidth;
        let pY = cellY * cellHeight;

        ctxt.lineCap = "butt";
        ctxt.lineJoin = "miter";
        ctxt.strokeStyle = this.borderColour;
        ctxt.strokeRect(pX, pY, cellWidth - 1, cellHeight - 1);
        // TODO: why are we adding 2 to x here for it to look right?
        ctxt.drawImage(this.image, pX + 2, pY + 2);
        return {width: 1, height: 1}
    };

    public contentEquals(anotherCell): boolean {
        // TODO: we should implement the pixel comparison instead?
        return this.image === anotherCell.image;
    }
}

const dummyCell = new RectCell("white", "white");
// Standard small icons are 16 * 16 
// we need room for border either side and a space
const cellWidth = 20;
const cellHeight = 20;

function createGrid(cellsWide: number, cellsHigh: number, defaultEntry: (gX, gY) => Cell): Cell[][] {
    var arr = new Array(cellsWide)
    for (let i = 0; i < arr.length; i++) {
        arr[i] = new Array(cellsHigh);
        for (let j = 0; j < cellsHigh; j++) {
            arr[i][j] = defaultEntry(i, j);
        }
    }
    return arr;
}

let cellGrid1: Cell[][] = createGrid(60, 41, (gX, gY) => new RectCell("white", "white"));

let cellGrid2: Cell[][] = createGrid(60, 41, (gX, gY) => new RectCell("white", "white"));

let activeGrid = cellGrid1;
let inactiveGrid = cellGrid2;

class CellBuilder {
    constructor(public gX: number,
                public gY: number) {};

    public update(cell: Cell): CellBuilder {
        activeGrid[this.gX][this.gY] = cell;
        return this;
    }

    public moveRight(offset: number = 1): CellBuilder {
        return new CellBuilder(this.gX + offset, this.gY);
    }

    public offset(offsetX: number, offsetY: number) {
        return new CellBuilder(this.gX + offsetX, this.gY + offsetY);
    }
}

class Subgrid {

    constructor(public x: number,
                public y: number,
                public cellsWide: number,
                public cellsHigh: number) {};

    topRight() {
        return new CellBuilder(
            this.x + this.cellsWide,
            this.y);
    }

    bottomLeft() {
        return new CellBuilder(
            this.x,
            this.y + this.cellsHigh);
    }

    cellAt(xOffset: number, yOffset:number, active: boolean = true): Cell {
        // TODO: bounds check this
        if (active) { 
            return activeGrid[this.x + xOffset][this.y + yOffset];
        }
        else {
            return inactiveGrid[this.x + xOffset][this.y + yOffset];
        }
        
    }

    eachCell(gridIndex: (gX: number, gY: number, cell: Cell) => void) {
        for (let gX = this.x; gX < this.x + this.cellsWide; gX++) {
            for (let gY = this.y; gY < this.y + this.cellsHigh; gY++) {
                let cell = activeGrid[gX][gY];
                gridIndex(gX, gY, cell);
            }
        }
    }

    public matchingCell(pX: number, pY: number): Cell | null {
        let leftPx = this.x * cellWidth;
        let rightPx = leftPx + this.cellsWide * cellWidth - 1;
        let cellX: number, cellY: number;
        if (pX >= leftPx && pX < rightPx) {
            cellX = this.x + Math.floor((pX - leftPx) / cellWidth);
        }
        else {
            return null;
        }
        let topPx = this.y * cellHeight;
        let botPx = topPx + this.cellsHigh * cellHeight;
        if (pY >= topPx && pY < botPx) {
            cellY = this.y + Math.floor((pY - topPx) / cellHeight);
        }
        else {
            return null;
        }
        return activeGrid[cellX][cellY];
    }
};

class SubgridBuilder extends Subgrid {

    public defaultOffsetX:number;
    public defaultOffsetY:number;

    constructor(public x: number,
                public y: number,
                public cellsWide: number,
                public cellsHigh: number,
                public offsetX: number=0,
                public offsetY: number=0) {
        super(x, y, cellsWide, cellsHigh);
        if (offsetX > cellsWide || offsetX < 0) {
            throw new Error("x OutOfBounds");
        }
        if (offsetY > cellsHigh || offsetY < 0) {
            throw new Error("y OutOfBounds");
        }
        this.defaultOffsetX = offsetX;
        this.defaultOffsetY = offsetY;
    };

    update(cell: Cell): SubgridBuilder {
        activeGrid[this.x + this.offsetX][this.y + this.offsetY] = cell;
        return this;
    }

    buildEach(cellIndex: (gX, gY) => void) {
        this.resetInner();
        for (let gX = 0; gX < this.cellsWide; gX++) {
            for (let gY = 0; gY < this.cellsHigh; gY++) {
                this.offsetX = gX;
                this.offsetY = gY; 
                cellIndex(gX, gY);
            }
        }
    }

    moveInnerRight(offset: number=1): SubgridBuilder {
        return new SubgridBuilder(
            this.x, this.y, this.cellsWide, this.cellsHigh,
            this.offsetX + offset, this.offsetY);
    }

    resetInner() {
        this.offsetX = this.defaultOffsetX;
        this.offsetY = this.defaultOffsetY;
    }
}

let mouseMappings = new SubgridBuilder(
    1, 1, 4, 1);
mouseMappings.update(new IconCell('#CCCCCC', document.querySelector('img#pencil-tool')))
    .moveInnerRight().update(new RectCell("#CCCCCC", "black"))
    .moveInnerRight().update(new RectCell("#CCCCCC", "blue"))
    .moveInnerRight().update(new RectCell("#CCCCCC", "white"));

let toolOptions = new SubgridBuilder(
    mouseMappings.topRight().gX + 2, 1, 2, 1
);
toolOptions.update(new IconCell('#CCCCCC', document.querySelector('img#pencil-tool')))
    .moveInnerRight().update(new IconCell('#CCCCCC', document.querySelector('img#border-tool')))
let pallete = new SubgridBuilder(
    toolOptions.topRight().gX + 2, 1, 9, 1);
pallete.update(new RectCell("#CCCCCC", "black"))
    .moveInnerRight().update(new RectCell("#CCCCCC", "white"))
    .moveInnerRight().update(new RectCell("#CCCCCC", "red"))
    .moveInnerRight().update(new RectCell("#CCCCCC", "green"))
    .moveInnerRight().update(new RectCell("#CCCCCC", "blue"))
    .moveInnerRight().update(new RectCell("#CCCCCC", "yellow"))
    .moveInnerRight().update(new RectCell("#CCCCCC", "pink"))
    .moveInnerRight().update(new RectCell("#CCCCCC", "cyan"))
    .moveInnerRight().update(new RectCell("#CCCCCC", "#CCCCCC"));

let mainGrid = new SubgridBuilder(
    1, pallete.bottomLeft().offset(0, 1).gY,
    35, 37);
const emptyCell = new RectCell("#CCCCCC", "white")
mainGrid.buildEach(function(gX, gY) {
    mainGrid.update(new RectCell("#CCCCCC", "white"));
});

let ruleGrid = new SubgridBuilder(
    mainGrid.topRight().moveRight(2).gX, mainGrid.topRight().gY,
    7, mainGrid.cellsHigh);
ruleGrid.buildEach(function(gX, gY) {
    let horizontalColour = "#CCCCCC";
    let midColour = 'blue';
    if (gY % 4 === 0) {
        horizontalColour = "red";
        midColour = "red";
    }
    let cellColour = horizontalColour;
    if (gX === 3) {
        cellColour = midColour;
    }
    ruleGrid.update(new RectCell(cellColour));
});

class Rule {
    constructor(
        public before: RectCell[][],
        public after: RectCell[][]
    ) {};
}


function readRule(yOffset: number = 1) {
    let beforePattern = createGrid(3, 3, function(gX, gY) {
        return ruleGrid.cellAt(gX ,gY + yOffset);
    }) as RectCell[][];
    let afterPattern = createGrid(3, 3, function(gX, gY) {
        return ruleGrid.cellAt(gX + 4, gY + yOffset);
    }) as RectCell[][];
    return new Rule(beforePattern, afterPattern);
}

class GridPosition {
    constructor(public x: number,
                public y: number) {};
}

function applyRule(rule: Rule) {
    let candidates = {};
    let matches = [];
    let whiteCell = new RectCell()
    if (rule.before[0][0].contentEquals(whiteCell) &&
        rule.before[0][1].contentEquals(whiteCell) &&
        rule.before[0][2].contentEquals(whiteCell) &&
        rule.before[1][0].contentEquals(whiteCell) &&
        rule.before[1][1].contentEquals(whiteCell) &&
        rule.before[1][2].contentEquals(whiteCell) &&
        rule.before[2][0].contentEquals(whiteCell) &&
        rule.before[2][1].contentEquals(whiteCell) &&
        rule.before[2][2].contentEquals(whiteCell))
    {
        // Processing these gives all kinds of strange anomalies
        // best to ignore for now
        return;
    }

    function markFoundCandidate(gX, gY, patX, patY) {
        let nextGx = gX,
            nextGy = gY;
        // No room for the pattern
        if (gY - patY > mainGrid.cellsHigh - 2) {
            return;
        }
        if (patY < 2) {
            nextGy += 1;
        }
        else {
            nextGy = gY - 2;
            nextGx += 1;
        }
        let nextKey = nextGx + "," + nextGy;
        if (candidates[nextKey] === undefined) {
            candidates[nextKey] = [];
        }
        let nextPatX = patX,
            nextPatY = patY;
        if (patY < 2) {
            nextPatY += 1;
        }
        else if (patX < 2) {
            nextPatY = 0;
            nextPatX += 1;
        }
        else {
            matches.push(new GridPosition(gX, gY));
            return;
        }
        candidates[nextKey].push(new GridPosition(nextPatX, nextPatY));
    }
    mainGrid.buildEach(function(gX, gY) {
        let currentRect = mainGrid.cellAt(gX, gY) as RectCell;
        let thisKey = gX + "," + gY;
        if (gY <= mainGrid.cellsHigh - 3
            && gX <= mainGrid.cellsWide - 3
            && currentRect.contentEquals(rule.before[0][0])) {
            markFoundCandidate(gX, gY, 0, 0);
        }
        if (candidates[thisKey] !== undefined) {
            let candidateList = candidates[thisKey];
            for (let i = 0; i < candidateList.length; i++) {
                const candidate = candidateList[i];
                if (currentRect.contentEquals(rule.before[candidate.x][candidate.y])) {
                    markFoundCandidate(gX, gY, candidate.x, candidate.y);
                }
            }
            candidates[thisKey] = undefined;
        }
    });
    console.log("Found " + matches.length + " matches.");
    for (let i = 0; i < matches.length; i++) {
        const patternEnd = matches[i];
        // TODO: Check for conflicts with other rules
        for (let x = patternEnd.x; x > patternEnd.x - 3; x--) {
            for (let y = patternEnd.y; y > patternEnd.y - 3; y--) {
                let patX = 2 - (patternEnd.x - x);
                let patY = 2 - (patternEnd.y - y);
                // TODO: change this assignment process, it should probably be something
                //       more like that the new cell steals the drawContent function or something
                (mainGrid.cellAt(x, y, false) as RectCell).fillColour = rule.after[patX][patY].fillColour;
            }
        }
    }
}



function runApp() {
    let canvas: HTMLCanvasElement = document.querySelector('#glCanvas');
    let ctxt: CanvasRenderingContext2D = canvas.getContext('2d');
    let zoom = 0;

    function processMouseEvents(e: MouseEvent) {
        let pressedButton = (
            mouseButtonsDown === 1 ? 1:
            mouseButtonsDown === 2 ? 3:
            mouseButtonsDown === 4 ? 2:
            null
        );
        if (e.currentTarget !== canvas || pressedButton === null) {
            return;
        }
        let canvasX = e.x - canvas.getBoundingClientRect().x;
        let canvasY = e.y - canvas.getBoundingClientRect().y;

        let toolDown = toolOptions.matchingCell(canvasX, canvasY);
        if (toolDown) {
            mouseMappings.resetInner()
            mouseMappings.update(toolDown);
        }

        let palleteDown = pallete.matchingCell(canvasX, canvasY) as RectCell;
        if (palleteDown) {
            let cell: RectCell = mouseMappings.cellAt(pressedButton, 0) as RectCell;
            cell.fillColour = palleteDown.fillColour;
            return;
        }
        let drawType: "fillColour" | "borderColour";
        if (mouseMappings.cellAt(0, 0).contentEquals(toolOptions.cellAt(0, 0))) {
            drawType = 'fillColour';
        }
        else if (mouseMappings.cellAt(0, 0).contentEquals(toolOptions.cellAt(1, 0))) {
            drawType = 'borderColour'
        }
        else {
            throw "I dunno this tool"
        }
        let mainGridDown = mainGrid.matchingCell(canvasX, canvasY);
        if (mainGridDown) {
            let buttonColour: RectCell = mouseMappings.cellAt(pressedButton, 0) as RectCell;
            (mainGridDown as RectCell)[drawType] = buttonColour.fillColour;
            return;
        }
        let ruleGridDown = ruleGrid.matchingCell(canvasX, canvasY);
        if (ruleGridDown) {
            let buttonColour: RectCell = mouseMappings.cellAt(pressedButton, 0) as RectCell;
            let ruleCell: RectCell = (ruleGridDown as RectCell);
            // TODO: make this more reasonable
            if (ruleCell.borderColour === "#CCCCCC") {
                ruleCell[drawType] = buttonColour.fillColour;
            }
        }
    }

    canvas.oncontextmenu = function(e) {
        e.preventDefault();
    }

    canvas.onmousedown = function(e: MouseEvent) {
        e.preventDefault();
        mouseButtonsDown = e.buttons;
        processMouseEvents(e);
    }
    canvas.onmouseup = function(e: MouseEvent) {
        mouseButtonsDown = e.buttons;
    };

    canvas.onmousemove = function(e: MouseEvent) {
        if (mouseButtonsDown) {
            processMouseEvents(e);
        }
    }

    let frameNumber = 0;
    function doFrame() {
        var t0 = performance.now();
        ctxt.clearRect(0, 0, 2000, 2000);

        for (let cellX = 0; cellX < activeGrid.length; cellX++) {
            const vertArray = activeGrid[cellX];
            for (let cellY = 0; cellY < vertArray.length; cellY++) {
                const element: Cell = vertArray[cellY];
                element.draw(ctxt, cellX, cellY);
                if (activeGrid[cellX][cellY]["image"]) {
                    inactiveGrid[cellX][cellY] = activeGrid[cellX][cellY]
                }
                else {
                    (inactiveGrid[cellX][cellY] as RectCell).fillColour = (activeGrid[cellX][cellY] as RectCell).fillColour;
                    (inactiveGrid[cellX][cellY] as RectCell).borderColour = (activeGrid[cellX][cellY] as RectCell).borderColour;
                }
            }
        }

        frameNumber += 1;
        if (frameNumber % 30 === 0) {
            ///*
            applyRule(readRule());
            applyRule(readRule(5));
            applyRule(readRule(9));
            applyRule(readRule(13));
            applyRule(readRule(17));
            applyRule(readRule(21));
            applyRule(readRule(25));
            applyRule(readRule(29));
            applyRule(readRule(33));
            var t1 = performance.now();
            console.log(t1 - t0);
            //*/
        }
        // Swap inactive and active grids
        if (activeGrid === cellGrid1) {
            activeGrid = cellGrid2;
            inactiveGrid = cellGrid1;
        }
        else {
            activeGrid = cellGrid1;
            inactiveGrid = cellGrid2;
        }
        /*
        let pallete: Grid = new Grid(2, 1, 10, 1, "black").drawNew(ctxt);
        let mainGrid: Grid = new Grid(
            1, pallete.followsBottom(), 40, maxVerticalTiles).drawNew(ctxt);
        for (let i = 0; i < maxVerticalTiles; i++) {
            let horizontalColour = "black";
            let midColour = 'blue';
            if (i % 4 === 0) {
                horizontalColour = "red";
                midColour = "red"
            }
            let g: Grid = new Grid(
                mainGrid.followsRight() + 5, mainGrid.top() + i,
                3, 1, horizontalColour).drawNew(ctxt);
            g = new Grid(g.followsRight(), g.top(), 1, 1, midColour).drawNew(ctxt);
            new Grid(g.followsRight(), g.top(), 3, 1, horizontalColour).drawNew(ctxt);
        }
        //drawCellGrid(ctxt, 50, 1, 3, 40, "black")
        //drawCellGrid(ctxt, 53, 1, 1, 40, "red")
        */
        window.requestAnimationFrame(doFrame);
        var t1 = performance.now();
    }
    window.requestAnimationFrame(doFrame);
}


window.onload = runApp;