"use strict";
import {COLOR_GREY, GridMouseEvent, GridCoordinate, GRID_WIDTH, GRID_HEIGHT, WILDCARD_CELL, PX, GU} from './common';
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
import { PaintInterpolater } from './PaintInterpolater';

export { icons } from './icons';
// Cell areas

// GETTING STARTED
// Ok, so if you haven't looked at this in a while just run
// npx webpack watch
// Then load the index.html file, changes made should automatically push to bundle.js

let mouseButtonsDown: number = 0
export let domCanvas: HTMLCanvasElement = document.querySelector('#glCanvas');

const dummyCell = new RectCell("white", "white");
export let screenGrid = new ScreenGrid(GRID_WIDTH, GRID_HEIGHT);

// Pixel coordinates relative to the canvas which everything
// is drawn on
export interface CanvasCoordinate
{
    cX: PX;
    cY: PX;
}

export function getEventCanvasCoordinate(event: MouseEvent): CanvasCoordinate
{
    return {
        cX: (event.x - domCanvas.getBoundingClientRect().x) as PX,
        cY: (event.y - domCanvas.getBoundingClientRect().y) as PX,
    }
}

export function convCanvasToScreenGrid(coord: CanvasCoordinate): GridCoordinate
{
    let screenBoundary = screenGrid.activeGridLayouts["screen"].bindingBoundary;
    return screenBoundary.absoluteGridCoordinate(coord);
}

export function getScreenGridCoordinate(e: MouseEvent)
{
    let canvasCoordinate = getEventCanvasCoordinate(e)
    let screenBoundary = screenGrid.activeGridLayouts["screen"].bindingBoundary;
    return screenBoundary.absoluteGridCoordinate(canvasCoordinate);
}

let lastPaintedCoordinate: {gX: number, gY: number} | undefined = undefined;
export function paintCell(e: MouseEvent, paintCoordinate: GridCoordinate, gridToChange: Grid)
{
    if (lastPaintedCoordinate !== undefined &&
        (lastPaintedCoordinate.gX !== paintCoordinate.gX || lastPaintedCoordinate.gY !== paintCoordinate.gY))
    {
        console.log(`paintCell diff ${paintCoordinate.gX - lastPaintedCoordinate.gX},${paintCoordinate.gY - lastPaintedCoordinate.gY} - coord - ${paintCoordinate.gX},${paintCoordinate.gY}`)
    }
    lastPaintedCoordinate = paintCoordinate;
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
        e.buttons === 1 ? 1 as GU:
        e.buttons === 2 ? 3 as GU:
        e.buttons === 4 ? 2 as GU:
        null
    );

    let cellToDraw = mouseMappings.cellFrom(screenGrid, pressedButton, 0 as GU) as any
    if (!cellToDraw.borderColour)
    {
        console.error("What kind of call am I using to paint with?")
        return;
    }
    if (mouseMappings.cellFrom(screenGrid, 0 as GU, 0 as GU).contentEquals(toolOptions.cellFrom(screenGrid, 0 as GU, 0 as GU))) {
        cellToDraw = cellToDraw.clone()
        cellToDraw.borderColour = cellUnderMouse.borderColour;
        gridToChange.update(paintCoordinate.gX, paintCoordinate.gY, cellToDraw)
    }
    else if (mouseMappings.cellFrom(screenGrid, 0 as GU, 0 as GU).contentEquals(toolOptions.cellFrom(screenGrid, 1 as GU, 0 as GU))) {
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

    let paintInterpolater = new PaintInterpolater();
    let mainAreaBoundary = screenGrid.activeGridLayouts["main"].bindingBoundary;
    function processMouseEvents(e: MouseEvent) {
        let pressedButton = (
            mouseButtonsDown === 1 ? 1 as GU:
            mouseButtonsDown === 2 ? 3 as GU:
            mouseButtonsDown === 4 ? 2 as GU:
            null
        );
        if (e.currentTarget !== domCanvas || pressedButton === null) {
            return;
        }
        let canvasCoordinate = getEventCanvasCoordinate(e)
        let toolOptions = screenGrid.activeGridLayouts["toolOptions"].bindingBoundary;
        let mouseMappings = screenGrid.activeGridLayouts["mouseMappings"].bindingBoundary;
        let toolDown = toolOptions.matchingCell(screenGrid, canvasCoordinate);
        if (toolDown) {
            mouseMappings.update(screenGrid, 0 as GU, 0 as GU, toolDown.clone());
            return;
        }

        let palleteDown = screenGrid.activeGridLayouts["pallete"].bindingBoundary.matchingCell(screenGrid, canvasCoordinate);
        if (palleteDown) {
            mouseMappings.update(screenGrid, pressedButton, 0 as GU, palleteDown.clone())
            return;
        }
        let mainCoordinate = mainAreaBoundary.relativeGridCoordinate(canvasCoordinate)
        if (mainCoordinate !== null) {
            paintInterpolater.paintTo(e, paintGrid, mainAreaBoundary)
            return;
        }

        let clearButtonDown = screenGrid.activeGridLayouts["clearButton"].bindingBoundary.matchingCell(screenGrid, canvasCoordinate);
        if (clearButtonDown && pressedButton === 1)
        {
            paintGrid.forEachInBox(undefined, (gx: number, gy: number, cell: Cell) => {
                (<RectCell>cell).borderColour = COLOR_GREY;
                (<RectCell>cell).fillColour = "white"
            });
            return;
        }

        let debugBoundary = screenGrid.activeGridLayouts["debugTools"].bindingBoundary
        let debugGridDown = debugBoundary.matchingCell(screenGrid, canvasCoordinate);
        if (debugGridDown && pressedButton === 1)
        {
            screenGrid.forEachInBox(debugBoundary, (gX: number, gY: number, cell: Cell) => {(<IconCell>cell).borderColour = COLOR_GREY});
            (<IconCell>debugGridDown).borderColour = "green"
            return;
        }

        let rules = screenGrid.activeGridLayouts["rules"];
        let insideRules = rules.bindingBoundary.matchingCell(screenGrid, canvasCoordinate);
        if (insideRules && e.type === 'mousedown')
        {
            let rulesContainer = rules.layout as CellFlexContainer
            rulesContainer.forElementsDepthFirst((element: CellFlexElement) => {
                if (element.name.startsWith("ruleCanvas"))
                {
                    let flexibleLayout = screenGrid.activeGridLayouts[element.name]
                    if (flexibleLayout.bindingBoundary.matchingCell(screenGrid, canvasCoordinate))
                    {
                        let cellRule: CellRuleCanvas = <CellRuleCanvas>flexibleLayout.layout;
                        let gridMouseEvent = new GridMouseEvent(
                            screenGrid, flexibleLayout.bindingBoundary,
                            flexibleLayout.bindingBoundary.gridCoordinateAtPXOffset(canvasCoordinate),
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
        paintInterpolater.paintStop()
    };

    domCanvas.onmousemove = function(e: MouseEvent) {
        if (mouseButtonsDown) {
            processMouseEvents(e);
        }
    }

    let frameNumber = 0;
    let searchingForMatches = false;
    let lastSearchTime = performance.now();
    let gridModifiers: GridModifer[];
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
        let debugState = (<IconCell>debugSubgrid.cellFrom(screenGrid, DebugOptions.Play as GU, 0 as GU)).borderColour === "green" ? DebugOptions.Play:
                         (<IconCell>debugSubgrid.cellFrom(screenGrid, DebugOptions.Step as GU, 0 as GU)).borderColour === "green" ? DebugOptions.Step:
                         DebugOptions.Pause
        frameNumber += 1;
        ///*
        if (!searchingForMatches && gridModifiers)
        {
            paintGrid.applyRules(gridModifiers);
            gridModifiers = [];
        }
        else
        {
            paintGrid.applyRules([]);
        }
        // Setup the background search for matches if it's time
        if (! searchingForMatches && frameNumber % 30 === 0 && (debugState == DebugOptions.Play || debugState == DebugOptions.Step)) {
            searchingForMatches = true;
            setTimeout(() => {
                let rules = readRules(screenGrid, screenGrid.activeGridLayouts);
                // PERF: prevent this dynamic array creation
                let ruleSubgrids: Subgrid[] = new Array(rules.length);
                for (let i = 0; i < rules.length; i++)
                {
                    ruleSubgrids[i] = rules[i].before;
                }
                let matches = paintGrid.matches(ruleSubgrids)
                gridModifiers = Array(matches.length);
                for (let i = 0; i < matches.length; i++)
                {
                    let match = matches[i];
                    gridModifiers[i] = {
                        applyPosition: {gX: match.gX, gY: match.gY},
                        toApply: rules[match.index].after
                    }
                }

                //console.log(t1 - t0);
                if (debugState === DebugOptions.Step)
                {
                    debugState = DebugOptions.Pause;
                }
                searchingForMatches = false;
            });
        }
        screenGrid.applyRules([])
        paintGrid.step();
        screenGrid.step();

        (<IconCell>debugSubgrid.cellFrom(screenGrid, DebugOptions.Play as GU, 0 as GU)).borderColour = debugState === DebugOptions.Play ? "green": COLOR_GREY;
        (<IconCell>debugSubgrid.cellFrom(screenGrid, DebugOptions.Step as GU, 0 as GU)).borderColour = debugState === DebugOptions.Step ? "green": COLOR_GREY;
        (<IconCell>debugSubgrid.cellFrom(screenGrid, DebugOptions.Pause as GU, 0 as GU)).borderColour = debugState === DebugOptions.Pause ? "green": COLOR_GREY;
        window.requestAnimationFrame(doFrame);
        var t1 = performance.now();
    }
    window.requestAnimationFrame(doFrame);
}


window.onload = runApp;