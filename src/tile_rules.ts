"use strict";
import {cellWidth, cellHeight, COLOR_GREY, createGrid, GridMouseEvent} from './common';
// Cells
import {Cell, AreaLayout} from './cells/Cell';
import {IconCell} from './cells/IconCell';
import {RectCell} from './cells/RectCell';
import { CellFlexContainer, CellFlexDirection, CellFlexElement } from './cells/areas/CellFlexContainer';
import { Subgrid } from './cells/areas/SubGrid';
import { CellRuleCanvas } from './cells/areas/CellRuleCanvas';
import { SingleCell } from './cells/areas/SingleCell';
import { CellArea } from './cells/areas/CellArea';

export { icons } from './icons';
// Cell areas

// GETTING STARTED
// Ok, so if you haven't looked at this in a while just run
// npx webpack watch
// Then load the index.html file, changes made should automatically push to bundle.js

let mouseButtonsDown: number = 0
export let domCanvas: HTMLCanvasElement = document.querySelector('#glCanvas');

const dummyCell = new RectCell("white", "white");

const GRID_WIDTH: number = 90;
const GRID_HEIGHT: number = 70
let cellGrid1: Cell[][] = createGrid(GRID_WIDTH, GRID_HEIGHT, (gX, gY) => new RectCell("white", "white"));
let cellGrid2: Cell[][] = createGrid(GRID_WIDTH, GRID_HEIGHT, (gX, gY) => new RectCell("white", "white"));
let fullExtentSubgrid = new Subgrid(0, 0, GRID_WIDTH, GRID_HEIGHT)

const MAIN_GRID_HEIGHT = 39;
const MAIN_GRID_WIDTH = 35;

let screenContainer = new CellFlexContainer(CellFlexDirection.Column, "screen");
let topRowContainer = new CellFlexContainer(CellFlexDirection.Row);
screenContainer.addElement(topRowContainer);
//let mouseMappings = new Subgrid(0, 0, 0, 0);
let mouseMapContainer = new CellFlexContainer(CellFlexDirection.Row, "mouseMappings");
mouseMapContainer.addElement(new SingleCell(new IconCell(COLOR_GREY, 'pencilTool')))
                 .addElement(new SingleCell(new RectCell(COLOR_GREY, "black")))
                 .addElement(new SingleCell(new RectCell(COLOR_GREY, "blue")))
                 .addElement(new SingleCell(new RectCell(COLOR_GREY, "white")))
topRowContainer.addElement(mouseMapContainer)
topRowContainer.addElement(new SingleCell(new RectCell("white", "white"))) // Padding
//let toolOptions = new Subgrid(0, 0, 0, 0);
let toolOptionContainer = new CellFlexContainer(CellFlexDirection.Row, "toolOptions")
toolOptionContainer.addElement(new SingleCell(new IconCell(COLOR_GREY, "pencilTool")))
                   .addElement(new SingleCell(new IconCell(COLOR_GREY, "borderTool")))
                   .addElement(new SingleCell(new IconCell(COLOR_GREY, "centerDot")))
topRowContainer.addElement(toolOptionContainer);
topRowContainer.addElement(new SingleCell(new RectCell("white", "white"))) // Padding
//let pallete = new Subgrid(0, 0, 0, 0);
let palleteContainer = new CellFlexContainer(CellFlexDirection.Row, "pallete")
palleteContainer.addElement(new SingleCell(new RectCell(COLOR_GREY, "black")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "white")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "red")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "green")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "blue")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "yellow")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "pink")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "cyan")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, COLOR_GREY)));
topRowContainer.addElement(palleteContainer);
topRowContainer.addElement(new SingleCell(new RectCell("white", "white")));

//let clearButtonGrid = new Subgrid(0, 0, 0, 0);
let clearButtonContainer = new CellFlexContainer(CellFlexDirection.Row, "clearButton")
clearButtonContainer.addElement(new SingleCell(new IconCell(COLOR_GREY, "bin")));
topRowContainer.addElement(clearButtonContainer)

screenContainer.addElement(new SingleCell(new RectCell("white", "white"))) // Padding
let contentContainer = new CellFlexContainer(CellFlexDirection.Row);
screenContainer.addElement(contentContainer);

// TODO: fix me
// exporting just so that icons can contiue working for now
// initialised later once the update is run
export let mainSubgrid: Subgrid = new Subgrid(0, 0, 0, 0)
let mainContainer = new CellFlexContainer(
    CellFlexDirection.Column, "main")
for (let row = 0; row < MAIN_GRID_HEIGHT; row++)
{
    let mainContainerRow = new CellFlexContainer(CellFlexDirection.Row);
    for (let column = 0; column < MAIN_GRID_WIDTH; column++)
    {
        mainContainerRow.addElement(new SingleCell(new RectCell(COLOR_GREY, "white")))
    }
    mainContainer.addElement(mainContainerRow);
}
contentContainer.addElement(mainContainer);
contentContainer.addElement(new SingleCell(new RectCell("white", "white"))) // Padding

//let rulePanelGrid = new Subgrid(0, 0, 0, 0);
let rulePanel = new CellFlexContainer(CellFlexDirection.Column, "rulePanel");

//let debugGrid = new Subgrid(0, 0, 0, 0);
let debugContainer = new CellFlexContainer(CellFlexDirection.Row, "debugTools");

enum DebugOptions
{
    // Note these are expected to align with the offsets in the debugContainer below
    Play = 0,
    Pause = 1,
    Step = 2
}
debugContainer.addElement(new SingleCell(new IconCell("green", "play")))
debugContainer.addElement(new SingleCell(new IconCell(COLOR_GREY, "pause")))
debugContainer.addElement(new SingleCell(new IconCell(COLOR_GREY, "step")))
rulePanel.addElement(debugContainer);
rulePanel.addElement(new SingleCell(new RectCell("white", "white"))) // Padding

let ruleContainer = new CellFlexContainer(CellFlexDirection.Column, 'rules');
for (let i: number = 0; i < 5; i++)
{
    let ruleRow = new CellFlexContainer(CellFlexDirection.Row, 'ruleContainer' + i);
    ruleRow.addElement(new CellRuleCanvas(7, 7, "ruleCanvasBefore" + i));
    ruleRow.addElement(new SingleCell(new IconCell(COLOR_GREY, "rightArrow")));
    ruleRow.addElement(new CellRuleCanvas(7, 7, 'ruleCanvasAfter' + i));
    ruleContainer.addElement(ruleRow);
    ruleContainer.addElement(new SingleCell(new RectCell("white", "white")));
}
rulePanel.addElement(ruleContainer);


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


// TODO: fix me
// exporting just so that icons can contiue working for now
export let activeGrid = cellGrid1;
let inactiveGrid = cellGrid2;
let cellGrid1Layouts: {[index: string]: AreaLayout} = {};
let cellGrid2Layouts: {[index: string]: AreaLayout} = {};
export let activeLayoutLookup = cellGrid1Layouts;
let inactiveLayoutLookup = cellGrid2Layouts;

class Rule {
    constructor(
        public before: Subgrid,
        public after: Subgrid
    )
    {}
}

const WILDCARD_CELL = new IconCell('white', 'centerDot');
export function paintCell(e: MouseEvent, subgrid: Subgrid)
{
    let canvasPx = e.x - domCanvas.getBoundingClientRect().x;
    let canvasPy = e.y - domCanvas.getBoundingClientRect().y;
    let mouseMappings = activeLayoutLookup["mouseMappings"].layoutSubgrid;
    let toolOptions = activeLayoutLookup["toolOptions"].layoutSubgrid;
    let drawType: 'fillColour' | 'borderColour' = 'fillColour';
    let subgridDown = subgrid.matchingCell(activeGrid, canvasPx, canvasPy);
    let pressedButton = (
        e.buttons === 1 ? 1:
        e.buttons === 2 ? 3:
        e.buttons === 4 ? 2:
        null
    );
    let chosenColour: string = (mouseMappings.cellAt(activeGrid, pressedButton, 0) as RectCell).fillColour;
    if (mouseMappings.cellAt(activeGrid, 0, 0).contentEquals(toolOptions.cellAt(activeGrid, 0, 0))) {
        if (subgridDown instanceof RectCell)
        {
            (subgridDown as RectCell).fillColour = chosenColour;
        }
        else
        {
            activeGrid[subgrid.gAbsoluteX(canvasPx)][subgrid.gAbsoluteY(canvasPy)] = new RectCell(COLOR_GREY, chosenColour);
        }
    }
    else if (mouseMappings.cellAt(activeGrid, 0, 0).contentEquals(toolOptions.cellAt(activeGrid, 1, 0))) {
        if (subgridDown instanceof RectCell)
        {
            (subgridDown as RectCell).borderColour = chosenColour;
        }
        else
        {
            activeGrid[subgrid.gAbsoluteX(canvasPx)][subgrid.gAbsoluteY(canvasPy)] = new RectCell(chosenColour, "white");
        }
    }
    else if (toolOptions.cellAt(activeGrid, 2, 0).contentEquals(mouseMappings.cellAt(activeGrid, 0, 0))) {
        console.log("Wildcard cell set?", WILDCARD_CELL)
        activeGrid[subgrid.gAbsoluteX(canvasPx)][subgrid.gAbsoluteY(canvasPy)] = WILDCARD_CELL.clone()
    }
    else {
        throw "I dunno this tool"
    }

    if (subgridDown) {
        let buttonColour: RectCell = mouseMappings.cellAt(activeGrid, pressedButton, 0) as RectCell;
        (subgridDown as RectCell)[drawType] = buttonColour.fillColour;
        return;
    }
}

// TODO: PERF: cache the rules so they don't have to be loaded completely on each frame
//let ruleCache: {[ruleName: string]: Rule} = {};
function readRules(beforeLayoutLookup: {[name: string]: AreaLayout}): Array<Rule>
{
    let rules: Array<Rule> = [];
    let beforeGrids: {[ruleId: string]: Subgrid} = {};
    let afterGrids: {[ruleId: string]: Subgrid} = {};
    let rulesBefore = beforeLayoutLookup["rules"].cellArea as CellFlexContainer;
    rulesBefore.forElementsDepthFirst((element: CellFlexElement) => {
        let beforeCanvas = element.name.match(/^ruleCanvasBefore(\d+)$/)
        if (beforeCanvas && beforeCanvas[1])
        {
            let layout = beforeLayoutLookup[element.name];
            beforeGrids[beforeCanvas[1]] = (layout.cellArea as CellRuleCanvas).dataSubgridFor(layout.layoutSubgrid);
        }
    })
    let rulesAfter = beforeLayoutLookup["rules"].cellArea as CellFlexContainer;
    rulesAfter.forElementsDepthFirst((element: CellFlexElement) => {
        let afterCanvas = element.name.match(/^ruleCanvasAfter(\d+)$/)
        if (afterCanvas && afterCanvas[1])
        {
            let layout = beforeLayoutLookup[element.name];
            afterGrids[afterCanvas[1]] = (layout.cellArea as CellRuleCanvas).dataSubgridFor(layout.layoutSubgrid);
        }
    });

    for (let ruleId in beforeGrids)
    {
        rules.push(new Rule(beforeGrids[ruleId], afterGrids[ruleId]))
    }
    return rules;
}

class GridPosition {
    constructor(public x: number,
                public y: number) {};
}

function applyRule(beforeGrid: Cell[][], destinationGrid: Cell[][], destinationSubgrid: Subgrid, rule: Rule) {
    let candidates: {[index: string]: GridPosition[]} = {};
    let matches: GridPosition[] = [];
    let whiteCell = new RectCell()
    let allWhite = true;
    rule.before.eachSubgridCell(beforeGrid, (sgX: number, sgY: number, cell: Cell) => {
        if (! cell.contentEquals(whiteCell))
        {
            allWhite = false;
            return false;
        }
    });
    if (allWhite)
    {
        // Processing these gives all kinds of strange anomalies
        // best to ignore for now
        return;
    }

    function markFoundCandidate(gX: number, gY: number, patX: number, patY: number) {
        let nextGx = gX,
            nextGy = gY;
        let destBottomRight = destinationSubgrid.bottomRight()
        // No room for the pattern
        if (gY - patY > (destBottomRight.gY - rule.before.cellsHigh) ||
            gY - patY > (destBottomRight.gY - rule.after.cellsHigh) ||
            gX - patX > (destBottomRight.gX - rule.before.cellsWide) ||
            gX - patX > (destBottomRight.gX - rule.after.cellsWide)) {
            return;
        }
        if (patY < (rule.before.cellsHigh - 1)) {
            nextGy += 1;
        }
        else {
            nextGy = gY - (rule.before.cellsHigh - 1);
            nextGx += 1;
        }
        let nextKey = nextGx + "," + nextGy;
        if (candidates[nextKey] === undefined) {
            candidates[nextKey] = [];
        }
        let nextPatX = patX,
            nextPatY = patY;
        if (patY < rule.before.cellsHigh - 1) {
            nextPatY += 1;
        }
        else if (patX < rule.before.cellsWide - 1) {
            nextPatY = 0;
            nextPatX += 1;
        }
        else {
            matches.push(new GridPosition(gX, gY));
            return;
        }
        candidates[nextKey].push(new GridPosition(nextPatX, nextPatY));
    }
    // TODO: PERF instead of just searching for cell 0, search for the cell value
    //       that is least common in the destination grid
    destinationSubgrid.eachSubgridCell(beforeGrid, function(gX, gY, cell) {
        let currentRect = cell;
        let thisKey = gX + "," + gY;
        if (gY <= destinationSubgrid.cellsHigh - rule.before.cellsHigh
            && gX <= destinationSubgrid.cellsWide - rule.before.cellsWide
            && (
                WILDCARD_CELL.contentEquals(rule.before.cellAt(beforeGrid, 0, 0))
                || currentRect.contentEquals(rule.before.cellAt(beforeGrid, 0, 0))
            ) ) {
            markFoundCandidate(gX, gY, 0, 0);
        }
        if (candidates[thisKey] !== undefined) {
            let candidateList = candidates[thisKey];
            for (let i = 0; i < candidateList.length; i++) {
                const candidate = candidateList[i];
                if (WILDCARD_CELL.contentEquals(rule.before.cellAt(beforeGrid, candidate.x, candidate.y))
                    || currentRect.contentEquals(rule.before.cellAt(beforeGrid, candidate.x, candidate.y))) {
                    markFoundCandidate(gX, gY, candidate.x, candidate.y);
                }
            }
            candidates[thisKey] = undefined;
        }
    });
    //console.log("Found " + matches.length + " matches.");
    for (let i = 0; i < matches.length; i++) {
        let gXPatternEnd = matches[i].x + (rule.after.cellsWide - rule.before.cellsWide);
        let gYPatternEnd = matches[i].y + (rule.after.cellsHigh - rule.before.cellsHigh);
        // TODO: Check for conflicts with other rules
        for (let x = gXPatternEnd; x > gXPatternEnd - rule.after.cellsWide; x--) {
            for (let y = gYPatternEnd; y > gYPatternEnd - rule.after.cellsHigh; y--) {
                let patX = rule.after.cellsWide - 1 - (gXPatternEnd - x);
                let patY = rule.after.cellsHigh - 1 - (gYPatternEnd - y);
                let newCellValue = rule.after.cellAt(beforeGrid, patX, patY);
                // Don't write the wildcards out to the grid as they are meant to just
                // keep the values intact for now
                if (! WILDCARD_CELL.contentEquals(newCellValue))
                {
                    destinationSubgrid.update(destinationGrid, x, y, newCellValue.clone());
                }
            }
        }
    }
}

function runApp() {
    let ctxt: CanvasRenderingContext2D = domCanvas.getContext('2d');
    screenContainer.updateGrid(cellGrid2, {}, cellGrid1, 0, 0, cellGrid1Layouts);
    screenContainer.updateGrid(cellGrid1, cellGrid1Layouts, cellGrid2, 0, 0, cellGrid2Layouts);

    // cellGrid2Container.updateGrid(cellGrid2, 0, 0, (flexLayout: FlexibleLayout) => {
    //     cellGrid2Layouts[flexLayout.flexContainer.name] = flexLayout;
    // });
    //let inactiveGridLayouts = cellGrid2Layouts;
    // TODO: remove this global, it's needed for icons.ts to work for now
    mainSubgrid = activeLayoutLookup["main"].layoutSubgrid; 

    function processMouseEvents(e: MouseEvent) {
        let pressedButton = (
            mouseButtonsDown === 1 ? 1:
            mouseButtonsDown === 2 ? 3:
            mouseButtonsDown === 4 ? 2:
            null
        );
        if (e.currentTarget !== domCanvas || pressedButton === null) {
            return;
        }
        let canvasX = e.x - domCanvas.getBoundingClientRect().x;
        let canvasY = e.y - domCanvas.getBoundingClientRect().y;
        let toolOptions = activeLayoutLookup["toolOptions"].layoutSubgrid;
        let mouseMappings = activeLayoutLookup["mouseMappings"].layoutSubgrid;
        let toolDown = toolOptions.matchingCell(activeGrid, canvasX, canvasY);
        if (toolDown) {
            mouseMappings.update(activeGrid, 0, 0, toolDown.clone());
            return;
        }

        let palleteDown = activeLayoutLookup["pallete"].layoutSubgrid.matchingCell(activeGrid, canvasX, canvasY) as RectCell;
        if (palleteDown) {
            let cell: RectCell = mouseMappings.cellAt(activeGrid, pressedButton, 0) as RectCell;
            cell.fillColour = palleteDown.fillColour;
            return;
        }
        let mainGridDown = mainSubgrid.matchingCell(activeGrid, canvasX, canvasY);
        if (mainGridDown) {
            paintCell(e, mainSubgrid);
            return;
        }

        let clearButtonDown = activeLayoutLookup["clearButton"].layoutSubgrid.matchingCell(activeGrid, canvasX, canvasY);
        if (clearButtonDown && pressedButton === 1)
        {
            mainSubgrid.eachSubgridCell(activeGrid, (gx: number, gy: number, cell: Cell) => {
                (<RectCell>cell).borderColour = COLOR_GREY;
                (<RectCell>cell).fillColour = "white"
            })
            return;
        }

        let debugSubgrid = activeLayoutLookup["debugTools"].layoutSubgrid
        let debugGridDown = debugSubgrid.matchingCell(activeGrid, canvasX, canvasY);
        if (debugGridDown && pressedButton === 1)
        {
            debugSubgrid.eachSubgridCell(activeGrid, (gX: number, gY: number, cell: Cell) => {(<IconCell>cell).borderColour = COLOR_GREY});
            (<IconCell>debugGridDown).borderColour = "green"
            return;
        }

        let rules = activeLayoutLookup["rules"];
        let insideRules = rules.layoutSubgrid.matchingCell(activeGrid, canvasX, canvasY);
        if (insideRules && e.type === 'mousedown')
        {
            let rulesContainer = rules.cellArea as CellFlexContainer
            rulesContainer.forElementsDepthFirst((element: CellFlexElement) => {
                if (element.name.startsWith("ruleCanvas"))
                {
                    let flexibleLayout = activeLayoutLookup[element.name]
                    if (flexibleLayout.layoutSubgrid.matchingCell(activeGrid, canvasX, canvasY))
                    {
                        let cellRule: CellRuleCanvas = <CellRuleCanvas>flexibleLayout.cellArea;
                        let gridMouseEvent = new GridMouseEvent(
                            activeGrid, flexibleLayout.layoutSubgrid,
                            flexibleLayout.layoutSubgrid.gOffsetX(canvasX),
                            flexibleLayout.layoutSubgrid.gOffsetY(canvasY),
                            e);
                        cellRule.mousedown(gridMouseEvent);
                        return;
                    }
                }
            });
        }
    }



    domCanvas.oncontextmenu = function(e) {
        e.preventDefault();
    }

    domCanvas.onmousedown = function(e: MouseEvent) {
        e.preventDefault();
        mouseButtonsDown = e.buttons;
        processMouseEvents(e);
    }
    document.onmouseup = function(e: MouseEvent) {
        mouseButtonsDown = e.buttons;
    };

    domCanvas.onmousemove = function(e: MouseEvent) {
        if (mouseButtonsDown) {
            processMouseEvents(e);
        }
    }

    let frameNumber = 0;
    function doFrame() {
        var t0 = performance.now();
        //console.debug("doFrame")
        ctxt.clearRect(0, 0, 2000, 2000);

        // TODO: Clear out all the cells and reset them to just be white cell, white border
        //       This is so that anytime that a grid container resizes you don't get left with overhanging mess
        
        // Run update for the screenContainer > 

    
        for (let cellX = 0; cellX < activeGrid.length; cellX++) {
            const vertArray = activeGrid[cellX];
            for (let cellY = 0; cellY < vertArray.length; cellY++) {
                const element: Cell = vertArray[cellY];
                element.draw(ctxt, cellX, cellY);
            }
        }
        let screenSubgrid = screenContainer.updateGrid(activeGrid, activeLayoutLookup, inactiveGrid, 0, 0, inactiveLayoutLookup)
        // Clear the cells outside the bounds of the rendered screen (dirty data can remain after resizing)
        let bottomLeft = screenSubgrid.bottomLeft();
        let topRight = screenSubgrid.topRight();
        for (let cellX = 0; cellX < GRID_WIDTH; cellX++)
        {
            let cellY = 0;
            if (cellX < topRight.gX)
            {
                cellY = bottomLeft.gY;
            }
            while (cellY < GRID_HEIGHT)
            {
                let cell = activeGrid[cellX][cellY];
                if (cell instanceof RectCell)
                {
                    cell.borderColour = "white"
                    cell.fillColour = "white"
                }
                else
                {
                    activeGrid[cellX][cellY] = new RectCell("white", "white");
                }
                cellY += 1;
            }
        }
        let debugSubgrid = activeLayoutLookup["debugTools"].layoutSubgrid;
        let debugState = (<IconCell>debugSubgrid.cellAt(activeGrid, DebugOptions.Play, 0)).borderColour === "green" ? DebugOptions.Play: 
                         (<IconCell>debugSubgrid.cellAt(activeGrid, DebugOptions.Step, 0)).borderColour === "green" ? DebugOptions.Step:
                         DebugOptions.Pause
        frameNumber += 1;
        ///*
        if (frameNumber % 30 === 0 && (debugState == DebugOptions.Play || debugState == DebugOptions.Step)) {
            let rules = readRules(activeLayoutLookup);
            for (let rule of rules)
            {
                applyRule(activeGrid, inactiveGrid, mainSubgrid, rule);
            }

            var t1 = performance.now();
            //console.log(t1 - t0);
            if (debugState === DebugOptions.Step)
            {
                debugState = DebugOptions.Pause;
            }
        }
        //*/
        // Swap inactive and active grids
        if (activeGrid === cellGrid1) {
            activeGrid = cellGrid2;
            activeLayoutLookup = cellGrid2Layouts;
            inactiveGrid = cellGrid1;
            inactiveLayoutLookup = cellGrid1Layouts;
        }
        else {
            activeGrid = cellGrid1;
            activeLayoutLookup = cellGrid1Layouts;
            inactiveGrid = cellGrid2;
            inactiveLayoutLookup = cellGrid2Layouts;
        }
        (<IconCell>debugSubgrid.cellAt(activeGrid, DebugOptions.Play, 0)).borderColour = debugState === DebugOptions.Play ? "green": COLOR_GREY;
        (<IconCell>debugSubgrid.cellAt(activeGrid, DebugOptions.Step, 0)).borderColour = debugState === DebugOptions.Step ? "green": COLOR_GREY;
        (<IconCell>debugSubgrid.cellAt(activeGrid, DebugOptions.Pause, 0)).borderColour = debugState === DebugOptions.Pause ? "green": COLOR_GREY;
        window.requestAnimationFrame(doFrame);
        var t1 = performance.now();
    }
    window.requestAnimationFrame(doFrame);
}


window.onload = runApp;