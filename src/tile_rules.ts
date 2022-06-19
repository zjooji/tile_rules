"use strict";
import {COLOR_GREY, GridMouseEvent, GridCoordinate, GRID_WIDTH, GRID_HEIGHT, WILDCARD_CELL, PX, GU} from './common';
// Cells
import {Cell, LayoutBinding} from './cell/Cell';
import {IconCell} from './cell/IconCell';
import {RectCell} from './cell/RectCell';
import { CellFlexContainer, CellFlexElement } from './layout/CellFlexContainer';
import { CellRectBoundary } from './CellRectBoundary';
import { CellRuleCanvas } from './layout/CellRuleCanvas';
import { Grid } from './grid/Grid';
import { DebugOptions, paintGrid, EditorGrid, getSubgridByName } from './grid/EditorGrid';
import { Subgrid } from './grid/Subgrid';
import { GridModifer } from './engine/GridModifier';
import { PaintInterpolater } from './PaintInterpolater';
import { DragAndDropGrid } from './grid/DragAndDropGrid';
import { RuleElement, RULE_ELEMENT_PREFIX } from './layout/RuleElement';
import { MouseMoveGrid } from './grid/MouseMoveGrid';
import { KeydownGrid } from './grid/KeydownGrid';
import { MatchResult } from './engine/MatchResult';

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
function getRuleElements(beforeGrid: Grid, beforeLayoutLookup: {[name: string]: LayoutBinding}): Array<RuleElement>
{
    let ruleContainer = beforeLayoutLookup["rules"].layout as CellFlexContainer;
    let ruleElementRegex = RegExp(`^${RULE_ELEMENT_PREFIX}\#([0-9])+$`)
    let ruleElements: Array<RuleElement> = [];
    ruleContainer.forElementsDepthFirst((element: CellFlexElement) => {
        let ruleElement = element.name.match(ruleElementRegex);
        if (ruleElement && ruleElement[1] && element instanceof RuleElement)
        {
            ruleElements.push(element);
        }
    });
    return ruleElements;
}

function andMatchResults(matchset1: MatchResult[], matchset2: MatchResult[]): MatchResult[]
{
    let matches: MatchResult[] = [];
    let index1 = 0, index2 = 0;
    while (index1 < matchset1.length && index2 < matchset2.length)
    {
        if (matchset1[index1].gX > matchset2[index2].gX)
        {
            index2 += 1;
        }
        else if (matchset1[index1].gX === matchset2[index2].gX &&
                 matchset1[index1].gY > matchset2[index2].gY)
        {
            index2 += 1
        }
        else if (matchset1[index1].gX === matchset2[index2].gX &&
                 matchset1[index1].gY === matchset2[index2].gY)
        {
            matches.push(matchset1[index1]);
            index1 += 1;
            index2 += 1;
        }
        else
        {
            index1 += 1
        }
    }
    return matches;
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
    let gridModifiers: {[id: string]: GridModifer} = {};
    // A grid modifier for applying no changes so that
    // we can ensure applyRules can be called on grids
    // which have outside influence that needs processing
    let dummyGridModifier: GridModifer = {
        applyPosition: [],
        toApply: new Subgrid(
            editorGrid,
            new CellRectBoundary(0 as GU, 0 as GU, 0 as GU, 0 as GU)
        )
    }
    function doFrame() {
        var t0 = performance.now();
        domCanvas.width  = domCanvas.offsetWidth;
        domCanvas.height = domCanvas.offsetHeight;
        //console.debug("doFrame")
        ctxt.clearRect(0, 0, 2000, 2000);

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
        for (let gridId in gridModifiers)
        {
            if (gridModifiers.hasOwnProperty(gridId))
            {
                let gridModifier = gridModifiers[gridId];
                let grid = getSubgridByName(gridId);
                grid.grid.applyRules(gridModifier);
            }
        }
        if (gridModifiers[paintGrid.id] === undefined)
        {
            //It's important we do this so that any manual painting
            //we do through direct writes is applied properly
            paintGrid.applyRules(dummyGridModifier);
        }
        gridModifiers = {};
        // Setup the background search for matches if it's time
        if (! searchingForMatches && frameNumber % 1 === 0 &&
              (debugState == DebugOptions.Play || debugState == DebugOptions.Step)) {
            searchingForMatches = true;
            setTimeout(() => {
                let frameStart = t0;
                let ruleElements = getRuleElements(editorGrid, editorGrid.activeGridLayouts);
                gridModifiers = {};
                for (let i = 0; i < ruleElements.length; i++)
                {
                    let ruleElement = ruleElements[i]
                    let ruleMatches: MatchResult[]|null = null;
                    // Push canvas searches to last as they are likely ore
                    ruleElements.sort(
                        (a, b) => ((a instanceof MouseMoveGrid || a instanceof KeydownGrid) ? 1 : 2) - 
                                  ((b instanceof MouseMoveGrid || b instanceof KeydownGrid) ? 1 : 2));
                    ruleElement.forEachBeforeCanvas((canvas: CellRuleCanvas) => {
                        let canvasLayout = editorGrid.activeGridLayouts[canvas.name]
                        let searchSubgrid = getSubgridByName(canvas.gridId(editorGrid, canvasLayout));
                        let dataBoundary = canvas.dataBoundaryFor(canvasLayout.bindingBoundary)
                        let matchResults = searchSubgrid.grid.matches(
                            [new Subgrid(editorGrid, dataBoundary)]);
                        if (ruleMatches !== null)
                        {
                            ruleMatches = andMatchResults(ruleMatches, matchResults)
                        }
                        else
                        {
                            ruleMatches = matchResults;
                        }
                        if (ruleMatches.length === 0)
                        {
                            return false;
                        }
                    });
                    if (ruleMatches && ruleMatches.length > 0)
                    {
                        ruleElement.forEachAfterCanvas((canvas: CellRuleCanvas) => {
                            let canvasLayout = editorGrid.activeGridLayouts[canvas.name];
                            let dataBoundary = canvas.dataBoundaryFor(canvasLayout.bindingBoundary);
                            let gridModifier = {
                                applyPosition: ruleMatches,
                                toApply: new Subgrid(editorGrid, dataBoundary)
                            }
                            gridModifiers[canvas.gridId(editorGrid, canvasLayout)] = gridModifier;
                        });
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
        // The order here is important for now as we are allowing some code
        // to directly write to grid values like our flexible layouts
        // and painting direct to grids
        editorGrid.applyRules(dummyGridModifier)
        paintGrid.step();
        editorGrid.step();
        window.requestAnimationFrame(doFrame);
    }
    window.requestAnimationFrame(doFrame);
}


window.onload = runApp;