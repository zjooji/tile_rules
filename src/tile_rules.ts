"use strict";
import {cellWidth, cellHeight, COLOR_GREY, createGrid} from './common';
// Cells
import {Cell} from './cells/Cell';
import {IconCell} from './cells/IconCell';
import {RectCell} from './cells/RectCell';
import { CellFlexContainer, CellFlexDirection } from './cells/areas/CellFlexContainer';
import { Subgrid } from './cells/areas/SubGrid';
import { CellRule } from './cells/areas/CellRule';

export { icons } from './icons';
// Cell areas

// GETTING STARTED
// Ok, so if you haven't looked at this in a while just run
// npx webpack watch
// Then load the index.html file, changes made should automatically push to bundle.js

let mouseButtonsDown: number = 0

const dummyCell = new RectCell("white", "white");

let cellGrid1: Cell[][] = createGrid(70, 41, (gX, gY) => new RectCell("white", "white"));
let cellGrid2: Cell[][] = createGrid(70, 41, (gX, gY) => new RectCell("white", "white"));

// TODO: fix me
// exporting just so that icons can contiue working for now
export let activeGrid = cellGrid1;
let inactiveGrid = cellGrid2;

const MAIN_GRID_HEIGHT = 39;
const MAIN_GRID_WIDTH = 35;

let screenContainer = new CellFlexContainer(CellFlexDirection.Row);
let topRowContainer = new CellFlexContainer(CellFlexDirection.Column);
screenContainer.addElement(topRowContainer);
let mouseMappings = new Subgrid(0, 0, 0, 0);
let mouseMapContainer = new CellFlexContainer(CellFlexDirection.Column, (_mouseMappings) => {mouseMappings = _mouseMappings});
mouseMapContainer.addElement(new IconCell(COLOR_GREY, document.querySelector('img#pencil-tool')))
                 .addElement(new RectCell(COLOR_GREY, "black"))
                 .addElement(new RectCell(COLOR_GREY, "blue"))
                 .addElement(new RectCell(COLOR_GREY, "white"))
topRowContainer.addElement(mouseMapContainer)
topRowContainer.addElement(new RectCell("white", "white")) // Padding
let toolOptions = new Subgrid(0, 0, 0, 0);
let toolOptionContainer = new CellFlexContainer(CellFlexDirection.Column, (_toolOptions) => {toolOptions = _toolOptions})
toolOptionContainer.addElement(new IconCell(COLOR_GREY, document.querySelector('img#pencil-tool')))
                   .addElement(new IconCell(COLOR_GREY, document.querySelector('img#border-tool')))
topRowContainer.addElement(toolOptionContainer);
topRowContainer.addElement(new RectCell("white", "white")) // Padding
let pallete = new Subgrid(0, 0, 0, 0);
let palleteContainer = new CellFlexContainer(CellFlexDirection.Column, (_pallete) => {pallete = _pallete})
palleteContainer.addElement(new RectCell(COLOR_GREY, "black"))
                .addElement(new RectCell(COLOR_GREY, "white"))
                .addElement(new RectCell(COLOR_GREY, "red"))
                .addElement(new RectCell(COLOR_GREY, "green"))
                .addElement(new RectCell(COLOR_GREY, "blue"))
                .addElement(new RectCell(COLOR_GREY, "yellow"))
                .addElement(new RectCell(COLOR_GREY, "pink"))
                .addElement(new RectCell(COLOR_GREY, "cyan"))
                .addElement(new RectCell(COLOR_GREY, COLOR_GREY));
topRowContainer.addElement(palleteContainer);
topRowContainer.addElement(new RectCell("white", "white"));

let clearButtonGrid = new Subgrid(0, 0, 0, 0);
let clearButtonContainer = new CellFlexContainer(CellFlexDirection.Column, (_clearButtonGrid) => {clearButtonGrid = _clearButtonGrid;})
clearButtonContainer.addElement(new IconCell(COLOR_GREY, document.querySelector('img#bin')));
topRowContainer.addElement(clearButtonContainer)

screenContainer.addElement(new RectCell("white", "white")) // Padding
let contentContainer = new CellFlexContainer(CellFlexDirection.Column);
screenContainer.addElement(contentContainer);

// TODO: fix me
// exporting just so that icons can contiue working for now
export let mainGrid = new Subgrid(0, 0, 0, 0)
let mainContainer = new CellFlexContainer(
    CellFlexDirection.Row, (_mainGrid) => {mainGrid = _mainGrid;})
for (let row = 0; row < MAIN_GRID_HEIGHT; row++)
{
    let mainContainerRow = new CellFlexContainer(CellFlexDirection.Column);
    for (let column = 0; column < MAIN_GRID_WIDTH; column++)
    {
        mainContainerRow.addElement(new RectCell(COLOR_GREY, "white"))
    }
    mainContainer.addElement(mainContainerRow);
}
contentContainer.addElement(mainContainer);
contentContainer.addElement(new RectCell("white", "white")) // Padding

let rulePanelGrid = new Subgrid(0, 0, 0, 0);
let rulePanel = new CellFlexContainer(CellFlexDirection.Row, (_rulePanelGrid) => {rulePanelGrid = _rulePanelGrid;});

let debugGrid = new Subgrid(0, 0, 0, 0);
let debugContainer = new CellFlexContainer(CellFlexDirection.Column, (_debugGrid => debugGrid = _debugGrid));

enum DebugOptions
{
    // Note these are expected to align with the offsets in the debugContainer below
    Play = 0,
    Pause = 1,
    Step = 2
}
debugContainer.addElement(new IconCell("green", document.querySelector('img#play')))
debugContainer.addElement(new IconCell(COLOR_GREY, document.querySelector('img#pause')))
debugContainer.addElement(new IconCell(COLOR_GREY, document.querySelector('img#step')))
rulePanel.addElement(debugContainer);
rulePanel.addElement(new RectCell("white", "white")) // Padding

let ruleSubgrids: {[index: string]: Subgrid} = {};

let newRuleContainer = new CellRule(7, 7, (_newRule) => {ruleSubgrids["newRule1"] = _newRule});
rulePanel.addElement(newRuleContainer);
let ruleGrid = new Subgrid(0, 0, 0, 0);
let ruleContainer = new CellFlexContainer(CellFlexDirection.Row, (_ruleGrid) => {ruleGrid = _ruleGrid;});

for (let ruleNumber = 0; ruleNumber < 9; ruleNumber++)
{
    let ruleBreakRow = new CellFlexContainer(CellFlexDirection.Column);
    for (let x = 0; x < 7; x++)
    {
        ruleBreakRow.addElement(new RectCell("red"))
    }
    ruleContainer.addElement(ruleBreakRow)
    for (let y = 0; y < 3; y++)
    {
        let ruleRow = new CellFlexContainer(CellFlexDirection.Column);
        for (let x = 0; x < 7; x++)
        {
            if (x == 3)
            {
                ruleRow.addElement(new RectCell("blue"));
            }
            else
            {
                ruleRow.addElement(new RectCell(COLOR_GREY));
            }
            
        }
        ruleContainer.addElement(ruleRow)
    }
}
let ruleBotRow = new CellFlexContainer(CellFlexDirection.Column);
for (let x = 0; x < 7; x++)
{
    ruleBotRow.addElement(new RectCell("red"))
}
ruleContainer.addElement(ruleBotRow)
rulePanel.addElement(ruleContainer)
/*
ruleGrid.buildEach(function(gX, gY) {
    let horizontalColour = COLOR_GREY;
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
*/
contentContainer.addElement(rulePanel);

// TODO: Do we need to regularly render these out to grids?
//       How do cell pattern updates get updated into containers so that
//       it all works?
screenContainer.updateGrid(inactiveGrid, 0, 0);
screenContainer.clone().updateGrid(activeGrid, 0, 0);

class Rule {
    constructor(
        public before: RectCell[][],
        public after: RectCell[][]
    ) {};
}


function readRule(grid: Cell[][], yOffset: number = 1) {
    let beforePattern = createGrid(3, 3, function(gX, gY) {
        return ruleGrid.cellAt(grid, gX ,gY + yOffset);
    }) as RectCell[][];
    let afterPattern = createGrid(3, 3, function(gX, gY) {
        return ruleGrid.cellAt(grid, gX + 4, gY + yOffset);
    }) as RectCell[][];
    return new Rule(beforePattern, afterPattern);
}

class GridPosition {
    constructor(public x: number,
                public y: number) {};
}

function applyRule(rule: Rule) {
    let candidates: {[index: string]: GridPosition[]} = {};
    let matches: GridPosition[] = [];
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

    function markFoundCandidate(gX: number, gY: number, patX: number, patY: number) {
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
    mainGrid.eachSubgridCell(activeGrid, function(gX, gY, cell) {
        let currentRect = <RectCell>cell;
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
                (mainGrid.cellAt(inactiveGrid, x, y) as RectCell).fillColour = rule.after[patX][patY].fillColour;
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

        let toolDown = toolOptions.matchingCell(activeGrid, canvasX, canvasY);
        if (toolDown) {
            mouseMappings.update(activeGrid, 0, 0, toolDown);
        }

        let palleteDown = pallete.matchingCell(activeGrid, canvasX, canvasY) as RectCell;
        if (palleteDown) {
            let cell: RectCell = mouseMappings.cellAt(activeGrid, pressedButton, 0) as RectCell;
            cell.fillColour = palleteDown.fillColour;
            return;
        }
        let drawType: "fillColour" | "borderColour";
        if (mouseMappings.cellAt(activeGrid, 0, 0).contentEquals(toolOptions.cellAt(activeGrid, 0, 0))) {
            drawType = 'fillColour';
        }
        else if (mouseMappings.cellAt(activeGrid, 0, 0).contentEquals(toolOptions.cellAt(activeGrid, 1, 0))) {
            drawType = 'borderColour'
        }
        else {
            throw "I dunno this tool"
        }
        let mainGridDown = mainGrid.matchingCell(activeGrid, canvasX, canvasY);
        if (mainGridDown) {
            let buttonColour: RectCell = mouseMappings.cellAt(activeGrid, pressedButton, 0) as RectCell;
            (mainGridDown as RectCell)[drawType] = buttonColour.fillColour;
            return;
        }

        let clearButtonDown = clearButtonGrid.matchingCell(activeGrid, canvasX, canvasY);
        if (clearButtonDown && pressedButton === 1)
        {
            mainGrid.eachSubgridCell(activeGrid, (gx, gy, cell) => {
                (<RectCell>cell).borderColour = COLOR_GREY;
                (<RectCell>cell).fillColour = "white"
            })
        }

        let debugGridDown = debugGrid.matchingCell(activeGrid, canvasX, canvasY);
        if (debugGridDown && pressedButton === 1)
        {
            debugGrid.eachSubgridCell(activeGrid, (gX, gY, cell) => {(<IconCell>cell).borderColour = COLOR_GREY});
            (<IconCell>debugGridDown).borderColour = "green"
        }

        let ruleGridDown = ruleGrid.matchingCell(activeGrid, canvasX, canvasY);
        if (ruleGridDown) {
            let buttonColour: RectCell = mouseMappings.cellAt(activeGrid, pressedButton, 0) as RectCell;
            let ruleCell: RectCell = (ruleGridDown as RectCell);
            // TODO: make this more reasonable
            if (ruleCell.borderColour === COLOR_GREY) {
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

        // TODO: Clear out all the cells and reset them to just be white cell, white border
        //       This is so that anytime that a grid container resizes you don't get left with overhanging mess
        
        // Run update for the screenContainer > 

        for (let cellX = 0; cellX < activeGrid.length; cellX++) {
            const vertArray = activeGrid[cellX];
            for (let cellY = 0; cellY < vertArray.length; cellY++) {
                const element: Cell = vertArray[cellY];
                element.draw(ctxt, cellX, cellY);
                let activeCell: any = activeGrid[cellX][cellY];
                if (activeCell["image"]) {
                    inactiveGrid[cellX][cellY] = activeCell
                }
                else {
                    (inactiveGrid[cellX][cellY] as RectCell).fillColour = (activeCell as RectCell).fillColour;
                    (inactiveGrid[cellX][cellY] as RectCell).borderColour = (activeCell as RectCell).borderColour;
                }
            }
        }
        //screenContainer.updateGrid(inactiveGrid, 0, 0);
        let debugState = (<IconCell>debugGrid.cellAt(activeGrid, DebugOptions.Play, 0)).borderColour === "green" ? DebugOptions.Play: 
                         (<IconCell>debugGrid.cellAt(activeGrid, DebugOptions.Step, 0)).borderColour === "green" ? DebugOptions.Step:
                         DebugOptions.Pause
        frameNumber += 1;
        if (frameNumber % 30 === 0 && (debugState == DebugOptions.Play || debugState == DebugOptions.Step)) {
            ///*
            applyRule(readRule(activeGrid));
            applyRule(readRule(activeGrid, 5));
            applyRule(readRule(activeGrid, 9));
            applyRule(readRule(activeGrid, 13));
            applyRule(readRule(activeGrid, 17));
            applyRule(readRule(activeGrid, 21));
            applyRule(readRule(activeGrid, 25));
            applyRule(readRule(activeGrid, 29));
            applyRule(readRule(activeGrid, 33));
            var t1 = performance.now();
            console.log(t1 - t0);
            if (debugState === DebugOptions.Step)
            {
                debugState = DebugOptions.Pause;
            }
        }
        (<IconCell>debugGrid.cellAt(activeGrid, DebugOptions.Play, 0)).borderColour = debugState === DebugOptions.Play ? "green": COLOR_GREY;
        (<IconCell>debugGrid.cellAt(activeGrid, DebugOptions.Step, 0)).borderColour = debugState === DebugOptions.Step ? "green": COLOR_GREY;
        (<IconCell>debugGrid.cellAt(activeGrid, DebugOptions.Pause, 0)).borderColour = debugState === DebugOptions.Pause ? "green": COLOR_GREY;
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