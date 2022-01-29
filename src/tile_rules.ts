"use strict";
import {cellWidth, cellHeight, COLOR_GREY, createGrid, GridMouseEvent, GridCoordinate, GRID_WIDTH, GRID_HEIGHT, WILDCARD_CELL} from './common';
// Cells
import {Cell, LayoutBinding} from './cell/Cell';
import {IconCell} from './cell/IconCell';
import {RectCell} from './cell/RectCell';
import { CellFlexContainer, CellFlexDirection, CellFlexElement } from './layout/CellFlexContainer';
import { CellRectBoundary } from './CellRectBoundary';
import { CellRuleCanvas } from './layout/CellRuleCanvas';
import { ArrayGrid } from './grid/ArrayGrid';
import { Rule } from './engine/Rule';
import { Grid } from './grid/Grid';
import { DebugOptions, screenContainer, ScreenGrid } from './grid/ScreenGrid';
import { Subgrid } from './grid/Subgrid';
import { GridModifer } from './engine/GridModifier';

export { icons } from './icons';
// Cell areas

// GETTING STARTED
// Ok, so if you haven't looked at this in a while just run
// npx webpack watch
// Then load the index.html file, changes made should automatically push to bundle.js

let mouseButtonsDown: number = 0
export let domCanvas: HTMLCanvasElement = document.querySelector('#glCanvas');

const dummyCell = new RectCell("white", "white");

//let cellGrid1: ArrayGrid = new ArrayGrid(GRID_WIDTH, GRID_HEIGHT, (gX, gY) => new RectCell("white", "white"));
//let cellGrid2: ArrayGrid = new ArrayGrid(GRID_WIDTH, GRID_HEIGHT, (gX, gY) => new RectCell("white", "white"));
//let fullExtentCellArea = new CellRectBoundary(0, 0, GRID_WIDTH, GRID_HEIGHT)

// TODO: fix me
// exporting just so that icons can contiue working for now
//export let activeGrid = cellGrid1;
//let inactiveGrid = cellGrid2;
//let cellGrid1Layouts: {[index: string]: LayoutBinding} = {};
//let cellGrid2Layouts: {[index: string]: LayoutBinding} = {};
//export let activeLayoutLookup = cellGrid1Layouts;
//let inactiveLayoutLookup = cellGrid2Layouts;

export let screenGrid = new ScreenGrid(GRID_WIDTH, GRID_HEIGHT);

export let mainAreaBoundary: CellRectBoundary;

export function paintCell(e: MouseEvent, paintBoundary: CellRectBoundary)
{
    let canvasPx = e.x - domCanvas.getBoundingClientRect().x;
    let canvasPy = e.y - domCanvas.getBoundingClientRect().y;
    let mouseMappings = screenGrid.activeGridLayouts["mouseMappings"].bindingBoundary;
    let toolOptions = screenGrid.activeGridLayouts["toolOptions"].bindingBoundary;
    let drawType: 'fillColour' | 'borderColour' = 'fillColour';
    let cellUnderMouse = paintBoundary.matchingCell(screenGrid, canvasPx, canvasPy);
    let pressedButton = (
        e.buttons === 1 ? 1:
        e.buttons === 2 ? 3:
        e.buttons === 4 ? 2:
        null
    );
    let chosenColour: string = (mouseMappings.cellFrom(screenGrid, pressedButton, 0) as RectCell).fillColour;
    if (mouseMappings.cellFrom(screenGrid, 0, 0).contentEquals(toolOptions.cellFrom(screenGrid, 0, 0))) {
        if (cellUnderMouse instanceof RectCell)
        {
            (cellUnderMouse as RectCell).fillColour = chosenColour;
        }
        else
        {
            screenGrid.update(paintBoundary.gAbsoluteX(canvasPx), paintBoundary.gAbsoluteY(canvasPy), new RectCell(COLOR_GREY, chosenColour));
        }
    }
    else if (mouseMappings.cellFrom(screenGrid, 0, 0).contentEquals(toolOptions.cellFrom(screenGrid, 1, 0))) {
        if (cellUnderMouse instanceof RectCell)
        {
            (cellUnderMouse as RectCell).borderColour = chosenColour;
        }
        else
        {
            screenGrid.update(paintBoundary.gAbsoluteX(canvasPx), paintBoundary.gAbsoluteY(canvasPy), new RectCell(chosenColour, "white"));
        }
    }
    else if (toolOptions.cellFrom(screenGrid, 2, 0).contentEquals(mouseMappings.cellFrom(screenGrid, 0, 0))) {
        console.log("Wildcard cell set?", WILDCARD_CELL)
        screenGrid.update(paintBoundary.gAbsoluteX(canvasPx), paintBoundary.gAbsoluteY(canvasPy), WILDCARD_CELL.clone())
    }
    else {
        throw "I dunno this tool"
    }

    if (cellUnderMouse) {
        let buttonColour: RectCell = mouseMappings.cellFrom(screenGrid, pressedButton, 0) as RectCell;
        (cellUnderMouse as RectCell)[drawType] = buttonColour.fillColour;
        return;
    }
}

// TODO: PERF: cache the rules so they don't have to be loaded completely on each frame
//let ruleCache: {[ruleName: string]: Rule} = {};
function readRules(beforeGrid: Grid, beforeLayoutLookup: {[name: string]: LayoutBinding}): Array<Rule>
{
    let rules: Array<Rule> = [];
    let beforeGrids: {[ruleId: string]: CellRectBoundary} = {};
    let afterGrids: {[ruleId: string]: CellRectBoundary} = {};
    let rulesBefore = beforeLayoutLookup["rules"].layout as CellFlexContainer;
    rulesBefore.forElementsDepthFirst((element: CellFlexElement) => {
        let beforeCanvas = element.name.match(/^ruleCanvasBefore(\d+)$/)
        if (beforeCanvas && beforeCanvas[1])
        {
            let layout = beforeLayoutLookup[element.name];
            beforeGrids[beforeCanvas[1]] = (layout.layout as CellRuleCanvas).dataSubgridFor(layout.bindingBoundary);
        }
    })
    let rulesAfter = beforeLayoutLookup["rules"].layout as CellFlexContainer;
    rulesAfter.forElementsDepthFirst((element: CellFlexElement) => {
        let afterCanvas = element.name.match(/^ruleCanvasAfter(\d+)$/)
        if (afterCanvas && afterCanvas[1])
        {
            let layout = beforeLayoutLookup[element.name];
            afterGrids[afterCanvas[1]] = (layout.layout as CellRuleCanvas).dataSubgridFor(layout.bindingBoundary);
        }
    });

    for (let ruleId in beforeGrids)
    {
        rules.push(
            new Rule(
                new Subgrid(beforeGrid, beforeGrids[ruleId]),
                new Subgrid(beforeGrid, afterGrids[ruleId]))
        );
    }
    return rules;
}

function applyRule(beforeGrid: Grid, destinationGrid: Grid, destinationSubgrid: CellRectBoundary, rule: Rule) {
    let whiteCell = new RectCell()
    let allWhite = true;
    rule.before.grid.forEachInBox(rule.before.boundary, (sgX: number, sgY: number, cell: Cell) => {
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
}

function runApp() {
    let ctxt: CanvasRenderingContext2D = domCanvas.getContext('2d');

    // cellGrid2Container.updateGrid(cellGrid2, 0, 0, (flexLayout: FlexibleLayout) => {
    //     cellGrid2Layouts[flexLayout.flexContainer.name] = flexLayout;
    // });
    //let inactiveGridLayouts = cellGrid2Layouts;
    // TODO: remove this global, it's needed for icons.ts to work for now
    mainAreaBoundary = screenGrid.activeGridLayouts["main"].bindingBoundary; 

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
        let toolOptions = screenGrid.activeGridLayouts["toolOptions"].bindingBoundary;
        let mouseMappings = screenGrid.activeGridLayouts["mouseMappings"].bindingBoundary;
        let toolDown = toolOptions.matchingCell(screenGrid, canvasX, canvasY);
        if (toolDown) {
            mouseMappings.update(screenGrid, 0, 0, toolDown.clone());
            return;
        }

        let palleteDown = screenGrid.activeGridLayouts["pallete"].bindingBoundary.matchingCell(screenGrid, canvasX, canvasY) as RectCell;
        if (palleteDown) {
            let cell: RectCell = mouseMappings.cellFrom(screenGrid, pressedButton, 0) as RectCell;
            cell.fillColour = palleteDown.fillColour;
            return;
        }
        let mainGridDown = mainAreaBoundary.matchingCell(screenGrid, canvasX, canvasY);
        if (mainGridDown) {
            paintCell(e, mainAreaBoundary);
            return;
        }

        let clearButtonDown = screenGrid.activeGridLayouts["clearButton"].bindingBoundary.matchingCell(screenGrid, canvasX, canvasY);
        if (clearButtonDown && pressedButton === 1)
        {
            screenGrid.forEachInBox(mainAreaBoundary, (gx: number, gy: number, cell: Cell) => {
                (<RectCell>cell).borderColour = COLOR_GREY;
                (<RectCell>cell).fillColour = "white"
            });
            return;
        }

        let debugBoundary = screenGrid.activeGridLayouts["debugTools"].bindingBoundary
        let debugGridDown = debugBoundary.matchingCell(screenGrid, canvasX, canvasY);
        if (debugGridDown && pressedButton === 1)
        {
            screenGrid.forEachInBox(debugBoundary, (gX: number, gY: number, cell: Cell) => {(<IconCell>cell).borderColour = COLOR_GREY});
            (<IconCell>debugGridDown).borderColour = "green"
            return;
        }

        let rules = screenGrid.activeGridLayouts["rules"];
        let insideRules = rules.bindingBoundary.matchingCell(screenGrid, canvasX, canvasY);
        if (insideRules && e.type === 'mousedown')
        {
            let rulesContainer = rules.layout as CellFlexContainer
            rulesContainer.forElementsDepthFirst((element: CellFlexElement) => {
                if (element.name.startsWith("ruleCanvas"))
                {
                    let flexibleLayout = screenGrid.activeGridLayouts[element.name]
                    if (flexibleLayout.bindingBoundary.matchingCell(screenGrid, canvasX, canvasY))
                    {
                        let cellRule: CellRuleCanvas = <CellRuleCanvas>flexibleLayout.layout;
                        let gridMouseEvent = new GridMouseEvent(
                            screenGrid, flexibleLayout.bindingBoundary,
                            flexibleLayout.bindingBoundary.gOffsetX(canvasX),
                            flexibleLayout.bindingBoundary.gOffsetY(canvasY),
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
        screenGrid.forEachInBox(undefined, (gX: number, gY: number, cell: Cell) =>{
            cell.draw(ctxt, gX, gY);
        })

        let debugSubgrid = screenGrid.activeGridLayouts["debugTools"].bindingBoundary;
        let debugState = (<IconCell>debugSubgrid.cellFrom(screenGrid, DebugOptions.Play, 0)).borderColour === "green" ? DebugOptions.Play: 
                         (<IconCell>debugSubgrid.cellFrom(screenGrid, DebugOptions.Step, 0)).borderColour === "green" ? DebugOptions.Step:
                         DebugOptions.Pause
        frameNumber += 1;
        ///*
        if (frameNumber % 30 === 0 && (debugState == DebugOptions.Play || debugState == DebugOptions.Step)) {
            let rules = readRules(screenGrid, screenGrid.activeGridLayouts);
            // PERF: prevent this dynamic array creation
            let ruleSubgrids: Subgrid[] = new Array(rules.length);
            for (let i = 0; i < rules.length; i++)
            {
                ruleSubgrids[i] = rules[i].before;
            }
            let matches = screenGrid.matches(ruleSubgrids)
            let gridModifers: GridModifer[] = Array(matches.length);
            for (let i = 0; i < matches.length; i++)
            {
                let match = matches[i];
                gridModifers[i] = {
                    applyPosition: {gX: match.gX, gY: match.gY},
                    toApply: rules[match.index].after
                }
            }
            screenGrid.applyRules(gridModifers)
            screenGrid.step();

            var t1 = performance.now();
            //console.log(t1 - t0);
            if (debugState === DebugOptions.Step)
            {
                debugState = DebugOptions.Pause;
            }
        }
        (<IconCell>debugSubgrid.cellFrom(screenGrid, DebugOptions.Play, 0)).borderColour = debugState === DebugOptions.Play ? "green": COLOR_GREY;
        (<IconCell>debugSubgrid.cellFrom(screenGrid, DebugOptions.Step, 0)).borderColour = debugState === DebugOptions.Step ? "green": COLOR_GREY;
        (<IconCell>debugSubgrid.cellFrom(screenGrid, DebugOptions.Pause, 0)).borderColour = debugState === DebugOptions.Pause ? "green": COLOR_GREY;
        window.requestAnimationFrame(doFrame);
        var t1 = performance.now();
    }
    window.requestAnimationFrame(doFrame);
}


window.onload = runApp;