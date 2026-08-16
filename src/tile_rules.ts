"use strict";

// GETTING STARTED
// Ok, so if you haven't looked at this in a while just run
// npx webpack watch
// Then load the index.html file, changes made should automatically push to bundle.js

// Note: it's important we import from the editor grid early as currently there are lot of files referring back to data there
//       which means you often end up with undefined imports if you don't do this first
import { DebugOptions, paintGrid, EditorGrid, addGridTab } from './grid/EditorGrid';
import { addRule } from './grid/RuleGrid';
import { getSubgridById, addGrid, eachKnownSubgrid } from './grid/GridListGrid';
import { COLOR_GREY, GridCoordinate, GRID_WIDTH, GRID_HEIGHT, PX, GU, px_cellWidth, px_cellHeight} from './constants';
import { GridMouseEvent, InteractionOptions, MouseAction } from './common';
import { FuncCell } from './cell/FuncCell';
import { GridModifer } from './engine/GridModifier';
import { MatchResult } from './engine/MatchResult';
import { MatchDefinition } from './engine/MatchDefinition';
import { ArrayGrid } from './grid/ArrayGrid';
import { DragAndDropGrid } from './grid/DragAndDropGrid';
import { Grid } from './grid/Grid';
import { Subgrid } from './grid/Subgrid';
import { GridCell, MatchIterator, generateId } from './grid/utils';
import { icons } from './icons';
import { CellFlexContainer } from './layout/CellFlexContainer';
import { CellRuleCanvas, ResultType } from './layout/CellRuleCanvas';
import { RuleElement, RULE_ELEMENT_PREFIX } from './layout/RuleElement';
import { PaintInterpolater } from './PaintInterpolater';
import { CellFlexElement } from './layout/CellFlexTypes';
import { LayoutBinding } from './layout/LayoutBinding';
import { loadStateFromStorage, saveStateToStorage } from './serialization';
import { ScrollableSubgridElement } from './layout/ScrollableSubgridElement';
import { MouseMoveInterpolater } from './MouseMoveInterpolater';
import { MouseDownOwner } from './MouseDownOwner';
import { RuleListGrid } from './grid/RuleListGrid';
import { MatchEvaluator } from './engine/MatchEvaluator';

export { icons } from './icons';
export { getLayout, logRegistry } from "./layout/layout_registry"

let mouseButtonsDown: number = 0;
export let domCanvas: HTMLCanvasElement = document.querySelector('#glCanvas');

const dummyCell = FuncCell.forFilledCell("white", "white");
export let editorGrid = new EditorGrid(GRID_WIDTH, GRID_HEIGHT);
addRule();

export let framesPerRuleApplication = 1;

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


function andMatchResults(matchset1: MatchResult[], matchset2: MatchIterator): MatchResult[]
{
    let matches: MatchResult[] = [];
    let index1 = 0;
    let currentValue2 = matchset2.next()
    while (index1 < matchset1.length && !currentValue2.done)
    {
        if (matchset1[index1].gX > currentValue2.value.gX)
        {
            currentValue2 = matchset2.next();
        }
        else if (matchset1[index1].gX === currentValue2.value.gX &&
                 matchset1[index1].gY > currentValue2.value.gY)
        {
            currentValue2 = matchset2.next();
        }
        else if (matchset1[index1].gX === currentValue2.value.gX &&
                 matchset1[index1].gY === currentValue2.value.gY)
        {
            matches.push(matchset1[index1]);
            index1 += 1;
            currentValue2 = matchset2.next();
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
    let saveCurrentState = false;
    let loadSaveState = false;

    let mouseInterpolater = new MouseMoveInterpolater();
    let mainAreaBoundary = editorGrid.activeGridLayouts["main"].bindingBoundary;
    let mouseDownOwner: MouseDownOwner|null = null;

    function getButtonOffset(eventButtons: number)
    {
        return eventButtons + 1;
        /*
        return (
            eventButtons === 1 ? 1 as GU:
            eventButtons === 2 ? 3 as GU:
            eventButtons === 4 ? 2 as GU:
            null
        );
        */
    }

    function handleMouseDown(gu_coordinate: GridCoordinate, e: MouseEvent) {
        let pressedButton = getButtonOffset(e.button);
        if (e.currentTarget !== domCanvas || pressedButton === null || gu_coordinate == null) {
            console.debug("handleMouseDown called off grid", pressedButton, gu_coordinate);
            return;
        }
        let editorGridCoordinate = editorGrid.activeGridLayouts['editor'].bindingBoundary.toInternalCoordinate(gu_coordinate);
        if (editorGridCoordinate == null)
        {
            console.debug("tile_rules.processMouseEvents received gu_coordinate outside the editor")
        }
        let mouseMappings = editorGrid.activeGridLayouts["mouseMappings"].bindingBoundary;
        let toolImageId = mouseMappings.cellFrom(editorGrid, 0 as GU, 0 as GU).getImageId()
        if (toolImageId === "dropper")
        {
            let cellUnderMouse = editorGrid.cellAt(gu_coordinate.gX, gu_coordinate.gY);
            // Set the draw cell to be whatever was under the mouse
            editorGrid.update(mouseMappings.gu_x + pressedButton as GU, mouseMappings.gu_y, cellUnderMouse)
            return;
        }
        mouseDownOwner = editorGrid.onMouseDown(gu_coordinate.gX, gu_coordinate.gY);
        if (mouseDownOwner === null)
        {
            applyTool(gu_coordinate, pressedButton, MouseAction.MOUSE_DOWN);
        }
    }

    function applyTool(gu_coordinate: GridCoordinate, buttonOffset: number, mouseAction: MouseAction)
    {
        console.debug("applyTool()", gu_coordinate, buttonOffset, mouseAction)
        let mouseMappings = editorGrid.activeGridLayouts["mouseMappings"].bindingBoundary;
        let toolImageId = mouseMappings.cellFrom(editorGrid, 0 as GU, 0 as GU).getImageId()
        let validInteractions = editorGrid.getValidInteractions(gu_coordinate.gX, gu_coordinate.gY);
        if (validInteractions & InteractionOptions.Click || validInteractions & InteractionOptions.Resize && mouseAction == MouseAction.MOUSE_DOWN)
        {
            // Click and resize rely on the mouse move and mouse up to perform actions so we can just do nothing
            console.debug("mousedown on clickable cell detected", gu_coordinate);
            return;
        }
        if (toolImageId === "pencilTool")
        {
            let assignedCell = mouseMappings.cellFrom(editorGrid, buttonOffset as GU, 0 as GU)
            let cellPaintValid = validInteractions & InteractionOptions.PaintCell
            let gridPaintValid = validInteractions & InteractionOptions.PaintGridId && assignedCell.isImage();
            if (! (cellPaintValid || gridPaintValid))
            {
                console.debug("Ignoring pencilTool as grid cell does not allow draw");
                return;
            }
            editorGrid.update(gu_coordinate.gX, gu_coordinate.gY, assignedCell);
            return;
        }
        if (toolImageId === "borderTool")
        {
            if (! (validInteractions & InteractionOptions.PaintBorder))
            {
                console.debug("Ignoring borderTool as grid cell does not allow draw");
                return;
            }
            let assignedCell = mouseMappings.cellFrom(editorGrid, mouseMappings.gu_x + buttonOffset as GU, mouseMappings.gu_y)
            let cellUnderMouse = editorGrid.cellAt(gu_coordinate.gX, gu_coordinate.gY)
            editorGrid.update(gu_coordinate.gX, gu_coordinate.gY, cellUnderMouse.withUpdatedBorderColour(assignedCell.toJson().state.fill));
        }
    }

    function processClickEvents(e: MouseEvent) {
        console.debug("tile_rules.processClickEvents called")
        let pressedButton = getButtonOffset(e.button) as GU;

        let canvasCoordinate = getEventCanvasCoordinate(e)
        let toolOptions = editorGrid.activeGridLayouts["toolOptions"].bindingBoundary;
        let mouseMappings = editorGrid.activeGridLayouts["mouseMappings"].bindingBoundary;
        let toolDown = toolOptions.matchingCell(editorGrid, canvasCoordinate);
        if (toolDown) {
            mouseMappings.update(editorGrid, 0 as GU, 0 as GU, toolDown);
            return;
        }

        let mainCoordinate = mainAreaBoundary.relativeGridCoordinate(canvasCoordinate)
        if (mainCoordinate !== null) {
            console.warn("Should paint the clicked location")
            return;
        }

        let palleteDown = editorGrid.activeGridLayouts["pallete"].bindingBoundary.matchingCell(editorGrid, canvasCoordinate);
        if (palleteDown) {
            mouseMappings.update(editorGrid, pressedButton, 0 as GU, palleteDown);
            return;
        }

        let clearButtonDown = editorGrid.activeGridLayouts["clearButton"].bindingBoundary.matchingCell(editorGrid, canvasCoordinate);
        if (clearButtonDown && pressedButton === 1)
        {
            let grid = editorGrid.selectedSubgrid().grid
            grid.forEachInBox(undefined, (gx: GU, gy: GU, cell: FuncCell) => {
                grid.update(gx, gy, FuncCell.forFilledCell(COLOR_GREY, "white"));
            });
            return;
        }

        let debugBoundary = editorGrid.activeGridLayouts["debugTools"].bindingBoundary
        let debugGridDown = debugBoundary.matchingCell(editorGrid, canvasCoordinate);
        if (debugGridDown && pressedButton === 1)
        {
            editorGrid.forEachInBox(debugBoundary, (gX: GU, gY: GU, cell: FuncCell) => {
                debugBoundary.update(editorGrid, gX, gY, cell.withUpdatedBorderColour(COLOR_GREY));
            });
            let gridDownCoordinate = debugBoundary.absoluteGridCoordinate(canvasCoordinate)
            editorGrid.update(gridDownCoordinate.gX, gridDownCoordinate.gY, debugGridDown.withUpdatedBorderColour("green"));
            return;
        }

        let ruleFilterBoundary = editorGrid.activeGridLayouts["ruleFilterOptions"].bindingBoundary
        let ruleFilterDown = ruleFilterBoundary.matchingCell(editorGrid, canvasCoordinate);
        if (ruleFilterDown && pressedButton === 1)
        {
            let gridDownCoordinate = ruleFilterBoundary.absoluteGridCoordinate(canvasCoordinate);
            let downCell = editorGrid.cellAt(gridDownCoordinate.gX, gridDownCoordinate.gY);
            if (downCell.borderColourMatches("green"))
            {
                editorGrid.update(gridDownCoordinate.gX, gridDownCoordinate.gY, ruleFilterDown.withUpdatedBorderColour(COLOR_GREY));
            }
            else
            {
                editorGrid.update(gridDownCoordinate.gX, gridDownCoordinate.gY, ruleFilterDown.withUpdatedBorderColour("green"));
            }
            return;
        }

        let addRuleButtonBoundary = editorGrid.activeGridLayouts["addRuleButton"].bindingBoundary;
        let addRuleButtonDown = addRuleButtonBoundary.matchingCell(editorGrid, canvasCoordinate)
        if (addRuleButtonDown && pressedButton === 1)
        {
            addRule()
        }

        let saveButtonBoundary = editorGrid.activeGridLayouts["saveButton"].bindingBoundary
        let saveButtonDown = saveButtonBoundary.matchingCell(editorGrid, canvasCoordinate)
        if (saveButtonDown && pressedButton === 1)
        {
            saveCurrentState = true;
        }

        let openSaveStateBoundary = editorGrid.activeGridLayouts["openSaveStateButton"].bindingBoundary
        let openSaveStateDown = openSaveStateBoundary.matchingCell(editorGrid, canvasCoordinate)
        if (openSaveStateDown && pressedButton === 1)
        {
            loadSaveState = true;
        }

        // Note: it's important we do this before processing gridTabsRow actions so we don't
        //       treat the addGridButton like a viewable grid
        let gridTabsBoundary = editorGrid.activeGridLayouts["gridTabsRow"].bindingBoundary;
        let addGridButtonBoundary = editorGrid.activeGridLayouts["addGridButton"].bindingBoundary;
        if (addGridButtonBoundary.matchingCell(editorGrid, canvasCoordinate) && pressedButton=== 1)
        {
            let generatedImage = generateId();
            let imageGrid = new ArrayGrid(generatedImage, paintGrid.gu_width, paintGrid.gu_height, (x, y) => FuncCell.forFilledCell(COLOR_GREY, "white"));

            // Unselect the current grid
            editorGrid.forEachInBox(gridTabsBoundary, (gX: GU, gY: GU, cell: FuncCell) => {
                if (cell.isImage() && cell.borderColourMatches("green"))
                {
                    gridTabsBoundary.update(editorGrid, gX, gY, cell.withUpdatedBorderColour(COLOR_GREY));
                }
            });
            let imageGridIcon = FuncCell.forImageCell("green", imageGrid.id, "white")
            addGrid(imageGrid)
            addGridTab(imageGridIcon)
        }


        let gridTabDown = gridTabsBoundary.matchingCell(editorGrid, canvasCoordinate);
        if (gridTabDown && pressedButton === 1 && gridTabDown.isImage())
        {
            let gridDownCoordinate = gridTabsBoundary.absoluteGridCoordinate(canvasCoordinate);
            if (gridTabDown.getImageId() === "crossBox")
            {
                console.debug("Removing gridTab")
                let gridTabsRowLayout = editorGrid.activeGridLayouts["gridTabsRow"].layout as CellFlexContainer;
                let removeTabName: string|null = null;
                let previousTabName: string|null = null;
                let followingTabName: string|null = null;
                gridTabsRowLayout.forElementsDepthFirst((gridTab: CellFlexElement) => {
                    if (gridTab.name.startsWith("gridTab_"))
                    {
                        if (editorGrid.activeGridLayouts[gridTab.name].bindingBoundary.contains(gridDownCoordinate))
                        {
                            removeTabName = gridTab.name;
                        }
                        else if (removeTabName === null)
                        {
                            previousTabName = gridTab.name;
                        }
                        else
                        {
                            followingTabName = gridTab.name;
                            return false;
                        }
                    }

                    return true;
                });
                let removeTabLayout = editorGrid.activeGridLayouts[removeTabName];
                if (removeTabLayout.bindingBoundary.cellFrom(editorGrid, 1 as GU, 0 as GU).borderColourMatches("green"))
                {
                    let newSelectedTab = followingTabName === null ? previousTabName : followingTabName;
                    let newSelectedTabBinding = editorGrid.activeGridLayouts[newSelectedTab];
                    let newSelectedTabCell = newSelectedTabBinding.bindingBoundary.cellFrom(editorGrid, 1 as GU, 0 as GU)
                    editorGrid.update(
                        newSelectedTabBinding.bindingBoundary.gu_x + 1 as GU, newSelectedTabBinding.bindingBoundary.gu_y,
                        newSelectedTabCell.withUpdatedBorderColour("green"));
                }
                gridTabsRowLayout.removeElement(removeTabName);
                return
            }
            editorGrid.forEachInBox(gridTabsBoundary, (gX: GU, gY: GU, cell: FuncCell) => {
                if (cell.isImage())
                {
                    gridTabsBoundary.update(editorGrid, gX, gY, cell.withUpdatedBorderColour(COLOR_GREY));
                }
            });
            editorGrid.update(gridDownCoordinate.gX, gridDownCoordinate.gY, gridTabDown.withUpdatedBorderColour("green"));
        }

    }

    domCanvas.oncontextmenu = function(e) {
        e.preventDefault();
    }

    let downEvents: {[button: number]: MouseEvent|undefined} = {};
    domCanvas.onmousedown = function(e: MouseEvent) {
        e.preventDefault();
        downEvents[e.button] = e;
        let editorGridCoordinate = getEditorGridCoordinate(e);
        handleMouseDown(editorGridCoordinate, e);
    }
    document.onmouseup = function(e: MouseEvent) {
        let pressedButton = getButtonOffset(e.button);
        let mouseMappings = editorGrid.activeGridLayouts["mouseMappings"].bindingBoundary;
        let upCoordinate = getEditorGridCoordinate(e);
        // If the dropper is activated just set the value and swap back to the drawing tool
        if (mouseMappings.cellFrom(editorGrid, 0 as GU, 0 as GU).contentEquals(FuncCell.forImageCell(COLOR_GREY, "dropper")))
        {
            let editorGridCoordinate = getEditorGridCoordinate(e);
            let cellUnderMouse = editorGrid.cellAt(editorGridCoordinate.gX, editorGridCoordinate.gY);
            // Set the draw cell to be whatever was under the mouse
            editorGrid.update(mouseMappings.gu_x + pressedButton as GU, mouseMappings.gu_y, cellUnderMouse)
            // Reset back to the pen again after the dropper has chosen something
            editorGrid.update(mouseMappings.gu_x, mouseMappings.gu_y, FuncCell.forImageCell(COLOR_GREY, "pencilTool"))
        }
        else if (DragAndDropGrid.getInstance().is_dragging())
        {
            console.debug("Dropping at ", upCoordinate);
            DragAndDropGrid.getInstance().doDrop(upCoordinate);
        }

        if (mouseDownOwner !== null)
        {
            mouseDownOwner.onMouseUp(getEditorGridCoordinate(e));
            mouseDownOwner = null;
        }
        else
        {
            console.debug("checking for tile_rules.click", e)
            let downCoordinate = downEvents[e.button] && getEditorGridCoordinate(downEvents[e.button]);
            if (downCoordinate && upCoordinate &&
                    downCoordinate.gX === upCoordinate.gX &&
                    downCoordinate.gY === upCoordinate.gY)
            {
                // The down event is the click event because it knows if it
                // was clicked in the canvas or not
                processClickEvents(downEvents[e.button]);
            }
        }

        downEvents[e.button] = undefined;
    };

    function handleMouseMove(gu_coordinate: GridCoordinate, e: MouseEvent) {
        let mouseMappings = editorGrid.activeGridLayouts["mouseMappings"].bindingBoundary;
        let toolOptions = editorGrid.activeGridLayouts["toolOptions"].bindingBoundary;
        let downCoordinate = downEvents["0"] && getEditorGridCoordinate(downEvents["0"]);
        if (! gu_coordinate)
        {
            return;
        }
        if (mouseDownOwner)
        {
            mouseDownOwner.onMouseMove(gu_coordinate);
            return;
        }
        if (gu_coordinate && downCoordinate &&
            (gu_coordinate.gX !== downCoordinate.gX || gu_coordinate.gY !== downCoordinate.gY))
        {
            if (toolOptions.contains(downCoordinate) && editorGrid.cellAt(downCoordinate.gX, downCoordinate.gY).contentEquals(FuncCell.forImageCell(COLOR_GREY, "dropper")))
            {
                mouseMappings.update(editorGrid, 0 as GU, 0 as GU, FuncCell.forImageCell(COLOR_GREY, "dropper"));
            }
            else if (!mouseMappings.cellFrom(editorGrid, 0 as GU, 0 as GU).contentEquals(FuncCell.forImageCell(COLOR_GREY, "dropper")) &&
                     !mouseMappings.cellFrom(editorGrid, 1 as GU, 0 as GU).contentEquals(editorGrid.cellAt(downCoordinate.gX, downCoordinate.gY)))
            {
                let isDragging = DragAndDropGrid.getInstance().startDrag(
                    editorGrid.cellAt(downCoordinate.gX, downCoordinate.gY));
                console.debug("Dragging -> ", isDragging)
            }
        }

        let pressedButton =  (
            e.buttons === 1 ? 0 as GU:
            e.buttons === 2 ? 2 as GU:
            e.buttons === 4 ? 1 as GU:
            null
        )
        if (DragAndDropGrid.getInstance().is_dragging() && gu_coordinate)
        {
            DragAndDropGrid.getInstance().doDrag(gu_coordinate)
        }
        else if (downEvents[pressedButton]) {
            applyTool(gu_coordinate, getButtonOffset(pressedButton), MouseAction.MOUSE_MOVE);
        }
    }

    domCanvas.onmousemove = function(e: MouseEvent) {
        mouseInterpolater.interpolateMoveEvent(
            e, editorGrid.activeGridLayouts['editor'].bindingBoundary,
            (gu_coordinate: GridCoordinate) => handleMouseMove(gu_coordinate, e))
    }

    domCanvas.onwheel = function(e: WheelEvent)
    {
        console.debug("onwheel event", e.deltaY)
        let gridCoordinate = getEditorGridCoordinate(e);
        if (! gridCoordinate)
        {
            return;
        }
        let gridDelta = e.deltaY > 0 ? 1 : -1;
        for (let layoutName of ScrollableSubgridElement.scrollableLayoutNames)
        {
            let layoutBinding = editorGrid.activeGridLayouts[layoutName];
            if (layoutBinding && layoutBinding.bindingBoundary.contains(gridCoordinate))
            {
                console.debug("onwheel inside scrollable subgrid");
                let scrollLayout = layoutBinding.layout as ScrollableSubgridElement;
                scrollLayout.scrollVerticalBy(editorGrid, layoutBinding.bindingBoundary, gridDelta);
            }
        }
    }

    let frameNumber = 0;
    let searchingForMatches = false;
    let lastSearchTime = performance.now();
    let gridModifiers: {[id: string]: GridModifer[]} = {};
    function doFrame() {
        var t0 = performance.now();
        if (saveCurrentState)
        {
            saveStateToStorage()
            saveCurrentState = false;
        }
        let debugSubgrid = editorGrid.activeGridLayouts["debugTools"].bindingBoundary;
        if (loadSaveState && !searchingForMatches)
        {
            loadSaveState = false
            loadStateFromStorage()
            editorGrid.forEachInBox(
                editorGrid.activeGridLayouts["debugTools"].bindingBoundary,
                (gX: GU, gY: GU, cell: FuncCell) => {
                    editorGrid.update(gX, gY, cell.withUpdatedBorderColour(COLOR_GREY))
                });
            let pauseCell = debugSubgrid.cellFrom(editorGrid, DebugOptions.Pause as GU, 0 as GU);
            debugSubgrid.update(editorGrid, DebugOptions.Play as GU, 0 as GU, pauseCell.withUpdatedBorderColour("green"));
        }
        domCanvas.width  = domCanvas.offsetWidth;
        domCanvas.height = domCanvas.offsetHeight;

        ctxt.clearRect(0, 0, domCanvas.width, domCanvas.height);
        // Run update for the editorContainer >
        let canvasRects = ctxt.canvas.getBoundingClientRect();
        let lastVisibleGx = Math.ceil(canvasRects.width / px_cellWidth)
        let lastVisibleGy = Math.ceil(canvasRects.height / px_cellHeight)
        editorGrid.forEachInBox(undefined, (gX: number, gY: number, cell: FuncCell) =>{
            if (gX < lastVisibleGx && gY < lastVisibleGy)
            {
                cell.draw(ctxt, gX, gY);
            }
        })

        let debugState: DebugOptions = (
            debugSubgrid.cellFrom(editorGrid, DebugOptions.Play as GU, 0 as GU).borderColourMatches("green") ? DebugOptions.Play:
            debugSubgrid.cellFrom(editorGrid, DebugOptions.Step as GU, 0 as GU).borderColourMatches("green") ? DebugOptions.Step:
            DebugOptions.Pause
        );

        frameNumber += 1;
        ///*
        const WHITE_CELL = FuncCell.forFilledCell(COLOR_GREY, "white");
        // Setup the background search for matches if it's time
        if (! searchingForMatches && (frameNumber % framesPerRuleApplication === 0) &&
              (debugState == DebugOptions.Play || debugState == DebugOptions.Step)) {
            searchingForMatches = true;
            // We previously used setTimeout here but it was intermittently causing stuttering issues
            // chromes throttles setTimeout and the rules about how this happens are not clear.
            // setTimeout can be improved by ensuring that all of the canvas fits into the viewable screen
            // and ensuring the timeout is not 0 (E.g. 15ms) but it was still nicer without it for now so it's commented out
            //setTimeout(() => {
                let frameStart = t0;
                let ruleGrids = RuleListGrid.getInstance().getRuleGrids();
                gridModifiers = {};
                for (let i = 0; i < ruleGrids.length; i++)
                {
                    let ruleGrid = ruleGrids[i]
                    let ruleElement = ruleGrid.getRuleElement();
                    let matchEvaluators: {[memoryNumber: number]: MatchEvaluator[]} = {};
                    let afterCanvases: {[index: number]: CellRuleCanvas[]} = {};
                    let potentialGridModifiers: [string, GridModifer][] = [];
                    ruleElement.forEachAfterCanvas((canvas: CellRuleCanvas) => {
                        if (canvas.memoryState !== undefined)
                        {
                            if (afterCanvases[canvas.memoryState] === undefined)
                            {
                                afterCanvases[canvas.memoryState] = []
                            }
                            afterCanvases[canvas.memoryState].push(canvas);
                        }
                    });

                    let firstCanvasChecked = false;
                    ruleElement.forEachBeforeCanvas((canvas: CellRuleCanvas) => {
                        let canvasLayout = ruleGrid.activeGridLayouts[canvas.name]
                        if (canvasLayout !== undefined)
                        {
                            let dataBoundary = canvas.dataBoundaryFor(canvasLayout.bindingBoundary)
                            let matchingSubgrid = new Subgrid(ruleGrid, dataBoundary)
                            // TODO: replaceme
                            // This currently disables a rule if the first before canvas is all white
                            // It's hacky but has been working well enough so far, it should be replaced at some point
                            if (! firstCanvasChecked)
                            {
                                let allWhite = true;
                                matchingSubgrid.grid.forEachInBox(matchingSubgrid.boundary, (gu_x: GU, gu_y: GU, cell: FuncCell) => {
                                    if (! cell.contentEquals(WHITE_CELL))
                                    {
                                        allWhite = false;
                                        return false;
                                    }
                                })
                                if (allWhite)
                                {
                                    return false;
                                }
                                firstCanvasChecked = true;
                            }
                            // Get iterators for the matches in the grids we are searching, store those
                            // results per memory state to make it easier to follow through to positionally "and" the
                            // results for any memory states that have more than one related match definition
                            let searchSubgrid = getSubgridById(canvas.gridId(ruleGrid, canvasLayout));
                            let isMatchingInverse = canvas.isMatchingInverse(matchingSubgrid.grid, canvasLayout.bindingBoundary);
                            let ruleResultType = canvas.getResultType(matchingSubgrid.grid, canvasLayout.bindingBoundary);
                            let matchDefinition: MatchDefinition = MatchDefinition.createMatchDefinition(matchingSubgrid, isMatchingInverse, ruleResultType);
                            let matchIteratorSource = searchSubgrid.grid.matches([matchDefinition]);
                            if (matchEvaluators[canvas.memoryState] === undefined)
                            {
                                matchEvaluators[canvas.memoryState] = []
                            }
                            matchEvaluators[canvas.memoryState].push({
                                "matchIterator": matchIteratorSource[0](),
                                "resultType": ruleResultType,
                                "searchSubgrid": searchSubgrid
                            });
                        }
                    });
                    let potentialMatches = true;
                    for (let memoryKey in matchEvaluators)
                    {
                        let memoryNumber = parseInt(memoryKey);
                        if (! matchEvaluators.hasOwnProperty(memoryNumber))
                        {
                            continue;
                        }
                        if (! potentialMatches)
                        {
                            break;
                        }
                        let ruleMatches: MatchResult[] = [];
                        // TODO: PERF - somehow we have to also figure out ordering that respects
                        //       the fact that certain memory numbers and/or checks within
                        //       memory numbers will be more likely to quickly knock out data
                        //       than others
                        matchEvaluators[memoryNumber].sort(
                            (a, b) => {
                                // We want matchesAllCells last so we don't waste time in
                                // andMatchResults unnecessarily
                                if (Boolean(a.matchIterator.matchesAllCells) !== Boolean(b.matchIterator.matchesAllCells))
                                {
                                    return Boolean(a.matchIterator.matchesAllCells) ? 1 : -1;
                                }
                                return a.matchIterator.expectedMatches() - b.matchIterator.expectedMatches()
                            }
                        )
                        if (matchEvaluators[memoryNumber].length > 0)
                        {
                            let matchEvaluator = matchEvaluators[memoryNumber][0]
                            let nextMatch = matchEvaluator.matchIterator.next();

                            while (! nextMatch.done)
                            {
                                ruleMatches.push(nextMatch.value);
                                if (matchEvaluator.resultType === ResultType.NotExists)
                                {
                                     break;
                                }
                                nextMatch = matchEvaluator.matchIterator.next();
                            }
                        }
                        //TODO: PERF have a deferred anding process (as opposed to this "Materialized" version)
                        //           which we apply to memory states that don't have after canvases. Yhat way
                        //           we can early exit and not compute the and results for entire grids
                        //           when all we really need is proof of existence for at least one match
                        potentialMatches = ruleMatches.length > 0;
                        if (matchEvaluators[memoryNumber][0].resultType === ResultType.NotExists)
                        {
                            potentialMatches = ruleMatches.length === 0;
                        }
                        if (! potentialMatches)
                        {
                            break
                        }

                        if (ruleMatches.length === 0)
                        {
                            matchEvaluators[memoryNumber][0].searchSubgrid.grid.forEachInBox(null, (gu_x: GU, gu_y: GU, cell: FuncCell) => {
                                ruleMatches.push({index: 0, gX: gu_x, gY: gu_y});
                            })
                            ruleMatches.sort((a: MatchResult, b: MatchResult) => {
                                if (a.gY === b.gY)
                                {
                                    return b.gX - a.gX;
                                }
                                return b.gY - a.gY;
                            });
                        }

                        if (matchEvaluators[memoryNumber][0].resultType === ResultType.Random)
                        {
                            let randomChoice = Math.floor(Math.random() * ruleMatches.length);
                            ruleMatches = [ruleMatches[randomChoice]];
                        }

                        for (let i = 1; i < matchEvaluators[memoryNumber].length && ruleMatches.length > 0; i++)
                        {
                            if (matchEvaluators[memoryNumber][i].matchIterator.matchesAllCells)
                            {
                                let matchEvaluator = matchEvaluators[memoryNumber][i];
                                let nextMatch = matchEvaluator.matchIterator.next()
                                if (nextMatch.done && matchEvaluator.resultType === ResultType.NotExists ||
                                    ! nextMatch.done && matchEvaluator.resultType !== ResultType.NotExists)
                                {
                                    continue;
                                }
                                else
                                {
                                    potentialMatches = false;
                                    ruleMatches = [];
                                    break
                                }
                            }
                            if (matchEvaluators[memoryNumber][i].resultType === ResultType.Random)
                            {
                                let resultsForRandom = [];
                                let matchIterator = matchEvaluators[memoryNumber][i].matchIterator;
                                let next = matchIterator.next();
                                while (! next.done)
                                {
                                    resultsForRandom.push(next.value);
                                    next = matchIterator.next();
                                }
                                if (resultsForRandom.length > 0)
                                {
                                    let randomMatch = resultsForRandom[Math.floor(Math.random() * resultsForRandom.length)];
                                    let randomMatchFound = false;
                                    for (let i = 0; i < ruleMatches.length; i++)
                                    {
                                        if (ruleMatches[i].gX === randomMatch.gX && ruleMatches[i].gY === randomMatch.gY)
                                        {
                                            ruleMatches = [ruleMatches[i]];
                                            break;
                                        }
                                    }
                                }

                                {
                                    potentialMatches = false;
                                    ruleMatches = [];
                                    break
                                }
                            }
                            ruleMatches = andMatchResults(ruleMatches, matchEvaluators[memoryNumber][i].matchIterator);
                        }
                        if (potentialMatches && afterCanvases[memoryNumber] && afterCanvases[memoryNumber].length > 0)
                        {
                            for (let canvas of afterCanvases[memoryNumber])
                            {
                                let canvasLayout = ruleGrid.activeGridLayouts[canvas.name];
                                if (canvasLayout)
                                {
                                    let dataBoundary = canvas.dataBoundaryFor(canvasLayout.bindingBoundary);
                                    let chosenMatches = ruleMatches;
                                    if (canvas.resultType === ResultType.Random && ruleMatches.length > 0)
                                    {
                                        let randomResultIndex = Math.floor(Math.random() * ruleMatches.length);
                                        chosenMatches = [ruleMatches[randomResultIndex]];
                                    }
                                    let gridModifier = {
                                        applyPosition: chosenMatches,
                                        toApply: new Subgrid(ruleGrid, dataBoundary)
                                    }
                                    let canvasGridId = canvas.gridId(ruleGrid, canvasLayout);
                                    potentialGridModifiers.push([canvasGridId, gridModifier])
                                }
                            }
                        }
                    }

                    if (potentialMatches)
                    {
                        for (let [canvasGridId, gridModifier] of potentialGridModifiers)
                        {
                            if (gridModifiers[canvasGridId] === undefined)
                            {
                                gridModifiers[canvasGridId] = [];
                            }
                            gridModifiers[canvasGridId].push(gridModifier);
                        }
                    }
                }

                if (debugState === DebugOptions.Step)
                {
                    debugState = DebugOptions.Pause;
                    let stepCell = debugSubgrid.cellFrom(editorGrid, DebugOptions.Step as GU, 0 as GU);
                    debugSubgrid.update(editorGrid, DebugOptions.Step as GU, 0 as GU, stepCell.withUpdatedBorderColour(COLOR_GREY));
                    let pauseCell = debugSubgrid.cellFrom(editorGrid, DebugOptions.Pause as GU, 0 as GU);
                    debugSubgrid.update(editorGrid, DebugOptions.Pause as GU, 0 as GU, pauseCell.withUpdatedBorderColour("green"));
                }
                searchingForMatches = false;
                var t1 = performance.now();
                //console.log(t1 - frameStart);
            //}, 15);
        }
        if (! searchingForMatches)
        {
            let gridsApplied: {[index: string]: boolean} = {};
            eachKnownSubgrid((subgrid: Subgrid) => {
                if (subgrid.grid.id !== editorGrid.id && ! gridsApplied[subgrid.grid.id])
                {
                    gridsApplied[subgrid.grid.id] = true;
                    subgrid.grid.applyRules(gridModifiers[subgrid.grid.id] || [])
                }
            })
            gridModifiers = {};
        }
        // The order here is important for now as we are allowing some code
        // to directly write to grid values like our flexible layouts
        // and painting direct to grids
        editorGrid.applyRules([]);
        // BUG? not sure if this is stepping through the right grids here
        let steppedGrids: {[index: string]: boolean} = {};
        eachKnownSubgrid((subgrid: Subgrid) => {
            if (subgrid.grid.id !== editorGrid.id && ! steppedGrids[subgrid.grid.id])
            {
                steppedGrids[subgrid.grid.id] = true;
                subgrid.grid.step()
            }
        })
        editorGrid.step();
        window.requestAnimationFrame(doFrame);
    }
    window.requestAnimationFrame(doFrame);
}


window.onload = runApp;