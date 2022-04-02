"use strict";
import {COLOR_GREY, GridMouseEvent, GridCoordinate, GRID_WIDTH, GRID_HEIGHT, WILDCARD_CELL} from './common';
// Cells
import {Cell, LayoutBinding} from './cell/Cell';
import {IconCell} from './cell/IconCell';
import {RectCell} from './cell/RectCell';
import { CellFlexContainer, CellFlexElement } from './layout/CellFlexContainer';
import { CellRectBoundary } from './CellRectBoundary';
import { CellRuleCanvas } from './layout/CellRuleCanvas';
import { Rule } from './engine/Rule';
import { Grid } from './grid/Grid';
import { DebugOptions, paintGrid, ScreenGrid } from './grid/ScreenGrid';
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

export function screenGridCoordinate(e: MouseEvent)
{
    let canvasPx = e.x - domCanvas.getBoundingClientRect().x;
    let canvasPy = e.y - domCanvas.getBoundingClientRect().y;
    let screenBoundary = screenGrid.activeGridLayouts["screen"].bindingBoundary;
    return screenBoundary.absoluteGridCoordinate(screenGrid, canvasPx, canvasPy);
}

let lastPaintedCell = {gX: 0, gY: 0}
export function paintCell(e: MouseEvent, paintCoordinate: GridCoordinate, gridToChange: Grid)
{
    if (lastPaintedCell.gX !== paintCoordinate.gX || lastPaintedCell.gY !== paintCoordinate.gY)
    {
        console.log(`paintCell diff ${paintCoordinate.gX - lastPaintedCell.gX},${paintCoordinate.gY - lastPaintedCell.gY} - coord - ${paintCoordinate.gX},${paintCoordinate.gY}`)
    }
    lastPaintedCell.gX = paintCoordinate.gX;
    lastPaintedCell.gY = paintCoordinate.gY;
    let mouseMappings = screenGrid.activeGridLayouts["mouseMappings"].bindingBoundary;
    let toolOptions = screenGrid.activeGridLayouts["toolOptions"].bindingBoundary;
    let drawType: 'fillColour' | 'borderColour' = 'fillColour';
    var cellUnderMouse = gridToChange.cellAt(paintCoordinate.gX, paintCoordinate.gY) as any
    if (cellUnderMouse.borderColour == undefined)
    {
        console.error("What kind of cell am I painting on?");
        return;
    }
    let pressedButton = (
        e.buttons === 1 ? 1:
        e.buttons === 2 ? 3:
        e.buttons === 4 ? 2:
        null
    );
    //let chosenColour: string = (mouseMappings.cellFrom(screenGrid, pressedButton, 0) as RectCell).fillColour;
    let cellToDraw = mouseMappings.cellFrom(screenGrid, pressedButton, 0) as any
    if (!cellToDraw.borderColour)
    {
        console.error("What kind of call am I using to paint with?")
        return;
    }
    if (mouseMappings.cellFrom(screenGrid, 0, 0).contentEquals(toolOptions.cellFrom(screenGrid, 0, 0))) {
        cellToDraw = cellToDraw.clone()
        cellToDraw.borderColour = cellUnderMouse.borderColour;
        gridToChange.update(paintCoordinate.gX, paintCoordinate.gY, cellToDraw)
    }
    else if (mouseMappings.cellFrom(screenGrid, 0, 0).contentEquals(toolOptions.cellFrom(screenGrid, 1, 0))) {
        // We are drawing the border so just take the border from the cellToDraw
        // and apply it to the cell under the mouse
        let cellWithChangedBorder = cellUnderMouse.clone();
        if (cellToDraw instanceof RectCell)
        {
            cellWithChangedBorder.borderColour = cellToDraw.fillColour
        }
        else
        {
            console.log("Not updating because the pallete isn't set to a RectCell")
        }
        gridToChange.update(paintCoordinate.gX, paintCoordinate.gY, cellWithChangedBorder);
    }
    else {
        throw "I dunno this tool"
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

function runApp() {
    let ctxt: CanvasRenderingContext2D = domCanvas.getContext('2d');

    // cellGrid2Container.updateGrid(cellGrid2, 0, 0, (flexLayout: FlexibleLayout) => {
    //     cellGrid2Layouts[flexLayout.flexContainer.name] = flexLayout;
    // });
    //let inactiveGridLayouts = cellGrid2Layouts;
    // TODO: remove this global, it's needed for icons.ts to work for now
    let mainAreaBoundary = screenGrid.activeGridLayouts["main"].bindingBoundary;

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

        let palleteDown = screenGrid.activeGridLayouts["pallete"].bindingBoundary.matchingCell(screenGrid, canvasX, canvasY);
        if (palleteDown) {
            mouseMappings.update(screenGrid, pressedButton, 0, palleteDown.clone())
            return;
        }
        let mainCoordinate = mainAreaBoundary.relativeGridCoordinate(screenGrid, canvasX, canvasY)
        if (mainCoordinate !== null) {
            paintCell(e, mainCoordinate, paintGrid);
            return;
        }

        let clearButtonDown = screenGrid.activeGridLayouts["clearButton"].bindingBoundary.matchingCell(screenGrid, canvasX, canvasY);
        if (clearButtonDown && pressedButton === 1)
        {
            paintGrid.forEachInBox(undefined, (gx: number, gy: number, cell: Cell) => {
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
        domCanvas.width  = domCanvas.offsetWidth;
        domCanvas.height = domCanvas.offsetHeight;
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
        let gridModifers: GridModifer[] = []
        ///*
        if (frameNumber % 30 === 0 && (debugState == DebugOptions.Play || debugState == DebugOptions.Step)) {
            let rules = readRules(screenGrid, screenGrid.activeGridLayouts);
            // PERF: prevent this dynamic array creation
            let ruleSubgrids: Subgrid[] = new Array(rules.length);
            for (let i = 0; i < rules.length; i++)
            {
                ruleSubgrids[i] = rules[i].before;
            }
            let matches = paintGrid.matches(ruleSubgrids)
            gridModifers = Array(matches.length);
            for (let i = 0; i < matches.length; i++)
            {
                let match = matches[i];
                gridModifers[i] = {
                    applyPosition: {gX: match.gX, gY: match.gY},
                    toApply: rules[match.index].after
                }
            }
            
            //console.log(t1 - t0);
            if (debugState === DebugOptions.Step)
            {
                debugState = DebugOptions.Pause;
            }
        }
        paintGrid.applyRules(gridModifers)
        screenGrid.applyRules([])
        paintGrid.step();
        screenGrid.step();

        (<IconCell>debugSubgrid.cellFrom(screenGrid, DebugOptions.Play, 0)).borderColour = debugState === DebugOptions.Play ? "green": COLOR_GREY;
        (<IconCell>debugSubgrid.cellFrom(screenGrid, DebugOptions.Step, 0)).borderColour = debugState === DebugOptions.Step ? "green": COLOR_GREY;
        (<IconCell>debugSubgrid.cellFrom(screenGrid, DebugOptions.Pause, 0)).borderColour = debugState === DebugOptions.Pause ? "green": COLOR_GREY;
        window.requestAnimationFrame(doFrame);
        var t1 = performance.now();
    }
    window.requestAnimationFrame(doFrame);
}


window.onload = runApp;