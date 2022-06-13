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
import { DebugOptions, paintGrid, EditorGrid } from './grid/EditorGrid';
import { Subgrid } from './grid/Subgrid';
import { GridModifer } from './engine/GridModifier';
import { PaintInterpolater } from './PaintInterpolater';
import { DragAndDropGrid } from './grid/DragAndDropGrid';

export { icons } from './icons';
// Cell areas

// GETTING STARTED
// Ok, so if you haven't looked at this in a while just run
// npx webpack watch
// Then load the index.html file, changes made should automatically push to bundle.js

let mouseButtonsDown: number = 0
export let domCanvas: HTMLCanvasElement = document.querySelector('#glCanvas');

const dummyCell = new RectCell("white", "white");
export let editorGrid = new EditorGrid(GRID_WIDTH, GRID_HEIGHT);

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

export function convCanvasToEditorGrid(coord: CanvasCoordinate): GridCoordinate
{
    let editorBoundary = editorGrid.activeGridLayouts["editor"].bindingBoundary;
    return editorBoundary.absoluteGridCoordinate(coord);
}

export function getEditorGridCoordinate(e: MouseEvent)
{
    let canvasCoordinate = getEventCanvasCoordinate(e)
    let editorBoundary = editorGrid.activeGridLayouts["editor"].bindingBoundary;
    return editorBoundary.absoluteGridCoordinate(canvasCoordinate);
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
    let mainAreaBoundary = editorGrid.activeGridLayouts["main"].bindingBoundary;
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
        let mainCoordinate = mainAreaBoundary.relativeGridCoordinate(canvasCoordinate)
        if (mainCoordinate !== null) {
            paintInterpolater.paintTo(e, paintGrid, mainAreaBoundary)
            return;
        }

        let rules = editorGrid.activeGridLayouts["rules"];
        let insideRules = rules.bindingBoundary.matchingCell(editorGrid, canvasCoordinate);
        if (insideRules && e.type === 'mousedown')
        {
            let rulesContainer = rules.layout as CellFlexContainer
            rulesContainer.forElementsDepthFirst((element: CellFlexElement) => {
                if (element.name.startsWith("ruleCanvas"))
                {
                    let flexibleLayout = editorGrid.activeGridLayouts[element.name]
                    if (flexibleLayout.bindingBoundary.matchingCell(editorGrid, canvasCoordinate))
                    {
                        let cellRule: CellRuleCanvas = <CellRuleCanvas>flexibleLayout.layout;
                        let gridMouseEvent = new GridMouseEvent(
                            editorGrid, flexibleLayout.bindingBoundary,
                            flexibleLayout.bindingBoundary.gridCoordinateAtPXOffset(canvasCoordinate),
                            e);
                        cellRule.mousedown(gridMouseEvent);
                        return;
                    }
                }
            });
        }
    }

    function processClickEvents(e: MouseEvent) {
        let pressedButton = (
            mouseButtonsDown === 1 ? 1 as GU:
            mouseButtonsDown === 2 ? 3 as GU:
            mouseButtonsDown === 4 ? 2 as GU:
            null
        );
        if (pressedButton === null) {
            return;
        }

        let canvasCoordinate = getEventCanvasCoordinate(e)
        let toolOptions = editorGrid.activeGridLayouts["toolOptions"].bindingBoundary;
        let mouseMappings = editorGrid.activeGridLayouts["mouseMappings"].bindingBoundary;
        let toolDown = toolOptions.matchingCell(editorGrid, canvasCoordinate);
        if (toolDown) {
            mouseMappings.update(editorGrid, 0 as GU, 0 as GU, toolDown.clone());
            return;
        }

        let mainCoordinate = mainAreaBoundary.relativeGridCoordinate(canvasCoordinate)
        if (mainCoordinate !== null) {
            paintInterpolater.paintTo(e, paintGrid, mainAreaBoundary)
            return;
        }

        let palleteDown = editorGrid.activeGridLayouts["pallete"].bindingBoundary.matchingCell(editorGrid, canvasCoordinate);
        if (palleteDown) {
            mouseMappings.update(editorGrid, pressedButton, 0 as GU, palleteDown.clone())
            return;
        }

        let clearButtonDown = editorGrid.activeGridLayouts["clearButton"].bindingBoundary.matchingCell(editorGrid, canvasCoordinate);
        if (clearButtonDown && pressedButton === 1)
        {
            paintGrid.forEachInBox(undefined, (gx: number, gy: number, cell: Cell) => {
                (<RectCell>cell).borderColour = COLOR_GREY;
                (<RectCell>cell).fillColour = "white"
            });
            return;
        }

        let debugBoundary = editorGrid.activeGridLayouts["debugTools"].bindingBoundary
        let debugGridDown = debugBoundary.matchingCell(editorGrid, canvasCoordinate);
        if (debugGridDown && pressedButton === 1)
        {
            editorGrid.forEachInBox(debugBoundary, (gX: number, gY: number, cell: Cell) => {(<IconCell>cell).borderColour = COLOR_GREY});
            (<IconCell>debugGridDown).borderColour = "green"
            return;
        }

        let gridTabsBoundary = editorGrid.activeGridLayouts["gridTabsRow"].bindingBoundary;
        let gridTabDown = gridTabsBoundary.matchingCell(editorGrid, canvasCoordinate);
        if (gridTabDown && pressedButton === 1 && gridTabDown instanceof IconCell)
        {
            editorGrid.forEachInBox(gridTabsBoundary, (gX: Number, gY: Number, cell: Cell) => {
                if (cell instanceof IconCell)
                {
                    cell.borderColour = COLOR_GREY;
                }
            });
            gridTabDown.borderColour = "green";
        }
    }

    domCanvas.oncontextmenu = function(e) {
        e.preventDefault();
    }

    let downEvents: {[button: number]: MouseEvent|undefined} = {};
    let isDragging: boolean|undefined = undefined;
    domCanvas.onmousedown = function(e: MouseEvent) {
        e.preventDefault();
        downEvents[e.button] = e;
        mouseButtonsDown = e.buttons;
        processMouseEvents(e);
    }
    document.onmouseup = function(e: MouseEvent) {
        let downCoordinate = downEvents[e.button] && getEditorGridCoordinate(downEvents[e.button]);
        let upCoordinate = getEditorGridCoordinate(e);
        if (isDragging)
        {
            DragAndDropGrid.getInstance().doDrop(upCoordinate);
        }
        else if (downCoordinate && upCoordinate &&
                 downCoordinate.gX === upCoordinate.gX &&
                 downCoordinate.gY === upCoordinate.gY)
        {
            // The down event is the click event because it knows if it
            // was clicked in the canvas or not
            processClickEvents(downEvents[e.button]);
        }

        if (e.button === 0)
        {
            isDragging = undefined;
        }
        downEvents[e.button] = undefined;
        paintInterpolater.paintStop()
        mouseButtonsDown = 0;
    };

    domCanvas.onmousemove = function(e: MouseEvent) {
        let currentCoordinate = getEditorGridCoordinate(e);
        if (isDragging === undefined)
        {
            let downCoordinate = downEvents["0"] && getEditorGridCoordinate(downEvents["0"]);
            if (currentCoordinate && downCoordinate &&
                (currentCoordinate.gX !== downCoordinate.gX || currentCoordinate.gY !== downCoordinate.gY))
            {
                isDragging = DragAndDropGrid.getInstance().startDrag(downCoordinate);
                console.debug("Dragging -> ", isDragging)
            }
        }
        if (isDragging && currentCoordinate)
        {
            DragAndDropGrid.getInstance().doDrag(currentCoordinate)
        }
        else if (mouseButtonsDown) {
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

        // Run update for the editorContainer >
        editorGrid.forEachInBox(undefined, (gX: number, gY: number, cell: Cell) =>{
            cell.draw(ctxt, gX, gY);
        })

        let debugSubgrid = editorGrid.activeGridLayouts["debugTools"].bindingBoundary;
        let debugState: DebugOptions = (
            (<IconCell>debugSubgrid.cellFrom(editorGrid, DebugOptions.Play as GU, 0 as GU)).borderColour === "green" ? DebugOptions.Play:
            (<IconCell>debugSubgrid.cellFrom(editorGrid, DebugOptions.Step as GU, 0 as GU)).borderColour === "green" ? DebugOptions.Step:
            DebugOptions.Pause
        );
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
        if (! searchingForMatches && frameNumber % 1 === 0 && (debugState == DebugOptions.Play || debugState == DebugOptions.Step)) {
            searchingForMatches = true;
            setTimeout(() => {
                let frameStart = t0;
                let rules = readRules(editorGrid, editorGrid.activeGridLayouts);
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

                if (debugState === DebugOptions.Step)
                {
                    debugState = DebugOptions.Pause;
                    (<IconCell>debugSubgrid.cellFrom(editorGrid, DebugOptions.Step as GU, 0 as GU)).borderColour = COLOR_GREY;
                    (<IconCell>debugSubgrid.cellFrom(editorGrid, DebugOptions.Pause as GU, 0 as GU)).borderColour = "green";
                }
                searchingForMatches = false;
                var t1 = performance.now();
                //console.log(t1 - frameStart);
            });
        }
        editorGrid.applyRules([])
        paintGrid.step();
        editorGrid.step();
        window.requestAnimationFrame(doFrame);
    }
    window.requestAnimationFrame(doFrame);
}


window.onload = runApp;