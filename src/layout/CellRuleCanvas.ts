"use strict"

import { createGrid, COLOR_GREY, GridMouseEvent, GU, TileEvent, GridCoordinate } from "../common";
import { domCanvas, getEventCanvasCoordinate, editorGrid, getEditorGridCoordinate } from "../tile_rules";
import { Cell } from "../cell/Cell";
import { IconCell } from "../cell/IconCell";
import { RectCell } from "../cell/RectCell";
import { CellLayout } from "./CellLayout";
import { CellFlexContainer } from "./CellFlexContainer";
import { CellFlexDirection, CellFlexElement } from "./CellFlexTypes";
import { CellRectBoundary } from "../CellRectBoundary";
import { PaintInterpolater } from "../PaintInterpolater";
import { DragAndDropGrid } from "../grid/DragAndDropGrid";
import { Grid } from "../grid/Grid";
import { IUpdateGrid } from "../grid/IUpdateGrid";
import { LayoutBinding } from "./LayoutBinding";
import { register } from "./layout_registry";

let mousemoveHandler:  ((event: MouseEvent) => void) | undefined = undefined;
let mouseupHandler: ((event: MouseEvent) => void) | undefined = undefined;

type MouseDownStatus = 'painting' | 'resizing' | 'addButtonDown' | 'closeButtonDown' | 'memoryButtonDown' | 'matchButtonDown' | 'na';

export const DEFAULT_CANVAS_WIDTH = 6 as GU;
export const DEFAULT_CANVAS_HEIGHT = 6 as GU;
export const CELL_RULE_CANVAS_PREFIX = 'ruleCanvas'
export class CellRuleCanvas implements IUpdateGrid
{

    preResizeGrid: Cell[][] | undefined = undefined;
    mouseDownStatus: MouseDownStatus = 'na';
    paintInterpolater:  PaintInterpolater;
    // TODO: convert memoryState to something that can load itself from the current grid (for save / load)
    memoryState: number = 2;
    toggleMatchButton: boolean = false;
    public static readonly TOGGLED_MEMORY_STATES: number = 5
    public onAddEvent = new TileEvent<CellRuleCanvas>()
    public onCloseEvent = new TileEvent<CellRuleCanvas>()
    private static nextCanvasId = 0;
    constructor(
        public gu_width: GU = DEFAULT_CANVAS_WIDTH,
        public gu_height: GU = DEFAULT_CANVAS_HEIGHT,
        public name: string | undefined = undefined)
    {
        if (name === undefined)
        {
            this.name = `${CELL_RULE_CANVAS_PREFIX}#${CellRuleCanvas.nextCanvasId}`;
            CellRuleCanvas.nextCanvasId += 1;
        }
        this.paintInterpolater = new PaintInterpolater();
        register(this)
    }

    get nearBorder() { return 0; };
    get farBorder() { return this.gu_width - 1; };
    get nearDots() { return 1; };
    get farDots() { return this.gu_width - 2; };
    get topBorder() { return 0; };
    get bottomBorder() { return this.gu_height - 1; };
    get topDots() { return 1; };
    get bottomDots() { return this.gu_height - 2; };
    get nearData() { return 2; };
    get farData() { return this.gu_width - 3; };
    get topData() { return 2; };
    get bottomData() { return this.gu_height - 3; };
    get memoryPosition(): GridCoordinate { return {gX: 0 as GU, gY: this.topDots as GU}};

    public static readonly CELL_ID: IconCell = new IconCell(COLOR_GREY, "paintCanvas");
    private static readonly CELL_EXPAND_ARROWS: IconCell = new IconCell(COLOR_GREY, "expandArrows", "cyan");
    private static readonly CELL_RULE_ADD: IconCell = new IconCell(COLOR_GREY, "plusBox", "cyan");
    private static readonly CELL_RULE_CLOSE: IconCell = new IconCell(COLOR_GREY, "crossBox", "cyan");
    private static readonly CELL_BORDER: RectCell = new RectCell(COLOR_GREY, "pink");
    private static readonly CELL_BSLASH_DOTS: IconCell = new IconCell("white", "bSlashDots");
    private static readonly CELL_FLSASH_DOTS: IconCell = new IconCell("white", "fSlashDots");
    private static readonly CELL_HORIZ_DOTS: IconCell = new IconCell("white", "horizontalDots");
    private static readonly CELL_VERT_DOTS: IconCell = new IconCell("white", "verticalDots");
    private static readonly CELL_BODY_DEFAULT: RectCell = new RectCell(COLOR_GREY, "white");
    private static readonly CELL_RULE_GRID_POSITION: IconCell = new IconCell("white", "gridPosition");
    public static readonly MEMORY_STATE_NOT_EXISTS: number = 0;
    public static readonly MEMORY_NONE: number = 1;
    private static readonly CELL_RULE_NOT_EXISTS: IconCell = new IconCell("white", "cross", "yellow")
    private static readonly CELL_RULE_MEMORY_1: RectCell = new RectCell("white", "yellow")
    private static readonly CELL_RULE_MEMORY_2: IconCell = new IconCell("white", "memory1", "yellow");
    private static readonly CELL_RULE_MEMORY_3: IconCell = new IconCell("white", "memory2", "yellow");
    private static readonly CELL_RULE_MEMORY_4: IconCell = new IconCell("white", "memory3", "yellow");
    private static readonly CELL_RULE_MEMORY_5: IconCell = new IconCell("white", "memory4", "yellow");
    private static readonly CELL_RULE_MEMORY_6: IconCell = new IconCell("white", "memory5", "yellow");
    private static readonly MATCH_ICON = new IconCell(COLOR_GREY, "match")
    private static readonly NO_MATCH_ICON = new IconCell(COLOR_GREY, "noMatch")

    mousedown(gmEvent: GridMouseEvent)
    {
        console.log("CellRuleCanvas.mousedown")
        if ( gmEvent.cellAreaOffset.gY === this.bottomBorder && gmEvent.cellAreaOffset.gX === this.farBorder)
        {
            this.mouseDownStatus = 'resizing';
            this.preResizeGrid = createGrid(this.gu_width, this.gu_height, (gX: number, gY: number) => {
                let x = (gmEvent.cellArea.gu_x + gX) as GU;
                let y = (gmEvent.cellArea.gu_y + gY) as GU;
                return gmEvent.grid.cellAt(x, y).clone()
            });
        }
        else if (gmEvent.cellAreaOffset.gX === this.topBorder && gmEvent.cellAreaOffset.gY === this.nearBorder)
        {
            let pressedButton = (
                gmEvent.domEvent.buttons === 1 ? 1 as GU:
                gmEvent.domEvent.buttons === 2 ? 3 as GU:
                gmEvent.domEvent.buttons === 4 ? 2 as GU:
                null
            );
            let toolOptions = editorGrid.activeGridLayouts["toolOptions"].bindingBoundary;
            let mouseMappings = editorGrid.activeGridLayouts["mouseMappings"].bindingBoundary;
            if (pressedButton && toolOptions.cellFrom(editorGrid, 0 as GU, 0 as GU).contentEquals(new IconCell(COLOR_GREY, "pencilTool")) &&
                mouseMappings.cellFrom(editorGrid, pressedButton, 0 as GU) instanceof IconCell)
            {
                gmEvent.cellArea.update(gmEvent.grid, gmEvent.cellAreaOffset.gX, gmEvent.cellAreaOffset.gY, mouseMappings.cellFrom(editorGrid, pressedButton, 0 as GU));
            }
        }
        else if ( gmEvent.cellAreaOffset.gY === this.bottomBorder && gmEvent.cellAreaOffset.gX === this.nearBorder)
        {
            console.log("addButton down")
            this.mouseDownStatus = 'addButtonDown';
        }
        else if (gmEvent.cellAreaOffset.gY === this.topBorder && gmEvent.cellAreaOffset.gX === this.farBorder)
        {
            console.log("closeButton down")
            this.mouseDownStatus = 'closeButtonDown'
        }
        else if (gmEvent.cellAreaOffset.gY === this.topDots && gmEvent.cellAreaOffset.gX === this.nearBorder)
        {
            console.log("memoryButton down");
            this.mouseDownStatus = 'memoryButtonDown';
        }
        else if (gmEvent.cellAreaOffset.gY === this.topData && gmEvent.cellAreaOffset.gX === this.nearBorder)
        {
            console.log("match button down");
            this.mouseDownStatus = 'matchButtonDown';
        }
        else if (gmEvent.cellAreaOffset.gX >= this.nearData && gmEvent.cellAreaOffset.gX <= this.farData &&
                 gmEvent.cellAreaOffset.gY >= this.topData && gmEvent.cellAreaOffset.gY <= this.bottomData)
        {
            this.mouseDownStatus = 'painting';
            this.paintInterpolater.paintTo(gmEvent.domEvent, editorGrid, editorGrid.activeGridLayouts["editor"].bindingBoundary)
        }
        else
        {
            this.mouseDownStatus = 'painting'
        }

        if (mouseupHandler)
        {
            throw "registering multiple mouseup handlers currently unsupported";
        }
        mouseupHandler = (event: MouseEvent) => {
            this.mouseup(event, gmEvent.cellArea);
        };
        document.addEventListener("mouseup", mouseupHandler);
        if (mousemoveHandler)
        {
            throw "registering multiple mousemove handlers currently unsupported"
        }
        mousemoveHandler = (event: MouseEvent) => {
            this.mousemove(event, gmEvent.cellArea)
        }
        domCanvas.addEventListener("mousemove", mousemoveHandler);
    }

    mouseup(e: MouseEvent, cellArea: CellRectBoundary)
    {
        this.paintInterpolater.paintStop();
        if (this.mouseDownStatus === 'resizing')
        {
            this.preResizeGrid = undefined;
        }
        let eventCoordinate = getEventCanvasCoordinate(e);
        let gu_offset = cellArea.gridCoordinateAtPXOffset(eventCoordinate);
        if (this.mouseDownStatus === 'addButtonDown' &&
            !DragAndDropGrid.getInstance().is_dragging() &&
            gu_offset.gY === this.bottomBorder &&
            gu_offset.gX === this.nearBorder)
        {
            console.log("addButton clicked")
            this.onAddEvent.dispatchEvent(this);
        }
        else if (this.mouseDownStatus === 'closeButtonDown' &&
                 !DragAndDropGrid.getInstance().is_dragging() &&
                 gu_offset.gY === this.topBorder &&
                 gu_offset.gX === this.farBorder)
        {
            console.log("closeButton clicked");
            this.onCloseEvent.dispatchEvent(this);
        }
        else if (this.mouseDownStatus === 'memoryButtonDown' &&
                !DragAndDropGrid.getInstance().is_dragging() &&
                gu_offset.gY === this.topDots &&
                gu_offset.gX === this.nearBorder)
        {
            this.memoryState = (this.memoryState + 1) % CellRuleCanvas.TOGGLED_MEMORY_STATES;
        }
        else if (this.mouseDownStatus === 'matchButtonDown' &&
                 !DragAndDropGrid.getInstance().is_dragging() &&
                 gu_offset.gY === this.topData &&
                 gu_offset.gX === this.nearBorder)
        {
            this.toggleMatchButton = ! this.toggleMatchButton;
        }
        this.mouseDownStatus = null;
        document.removeEventListener("mouseup", mouseupHandler);
        mouseupHandler = undefined;
        domCanvas.removeEventListener("mousemove", mousemoveHandler)
        mousemoveHandler = undefined;
    }

    mousemove(e: MouseEvent, cellArea: CellRectBoundary)
    {
        if (this.mouseDownStatus !== 'na')
        {
            let canvasCoordinate = getEventCanvasCoordinate(e);
            let gu_offset = cellArea.gridCoordinateAtPXOffset(canvasCoordinate)
            if (this.mouseDownStatus === 'resizing')
            {
                // Note: the substition for 4 here is to make sure the rule grid is at least 3 squares wide to leave room
                //       for the border on both sides and the dots on both sides and 1 for the rule itself
                let newGridWidth = this.gu_width + ( (gu_offset.gX < 4 ? 4: gu_offset.gX) - this.farBorder);
                let newGridHeight = this.gu_height + ( (gu_offset.gY < 4 ? 4: gu_offset.gY) - this.bottomBorder);
                if (this.gu_width != newGridWidth || this.gu_height !== newGridHeight)
                {
                    console.debug("grid dimensions changed gridWidth: " + this.gu_width + "->" + newGridWidth + ", gridHeight: " + this.gu_height + "->" + newGridHeight)
                }
                this.gu_width = newGridWidth as GU;
                this.gu_height = newGridHeight as GU;
            }
            else if (this.mouseDownStatus === 'painting')
            {
                let gu_editorCoordinate = getEditorGridCoordinate(e);
                let currentGridBoundary = editorGrid.activeGridLayouts[this.name].bindingBoundary;

                if (gu_editorCoordinate.gX >= currentGridBoundary.gu_x + this.nearData &&
                    gu_editorCoordinate.gX <= currentGridBoundary.gu_x + this.farData &&
                    gu_editorCoordinate.gY >= currentGridBoundary.gu_y + this.topData &&
                    gu_editorCoordinate.gY <= currentGridBoundary.gu_y + this.bottomData)
                {
                    this.paintInterpolater.paintTo(e, editorGrid, editorGrid.activeGridLayouts["editor"].bindingBoundary)
                }
            }
            else if (this.mouseDownStatus === null || this.mouseDownStatus === undefined || ! (this.mouseDownStatus.indexOf("ButtonDown") > 0))
            {
                throw "Unexpected mouseDownStatus encountered " + this.mouseDownStatus;
            }
        }
    }

    // TODO: PERF, I'm using object creation here to assign values rather than reusing objects as an experiment
    //       measure the performance impact here and possibly revert to reusing objects instead?
    updateGrid(ro_priorGrid: Cell[][], ro_priorLayoutLookup: {[index: string]: LayoutBinding},
               grid: Cell[][], gu_cellX: GU, gu_cellY: GU,
               out_LayoutLookup: {[index: string]: LayoutBinding}): CellRectBoundary
    {
        let priorLayout = ro_priorLayoutLookup[this.name]
        let maxPriorDataX = -1;
        let maxPriorDataY = -1;
        if (priorLayout)
        {
            maxPriorDataX = priorLayout.bindingBoundary.gu_cellsWide - 3;
            maxPriorDataY = priorLayout.bindingBoundary.gu_cellsHigh - 3;
        }
        // The 4 is to account for the border size + the dots around the outside
        for (let gu_y = 0 as GU; gu_y < this.gu_height; gu_y++)
        {
            let newRuleColumns = new CellFlexContainer(CellFlexDirection.Row)
            for (let gu_x = 0 as GU; gu_x < this.gu_width; gu_x++)
            {
                let gridX = gu_cellX + gu_x;
                let gridY = gu_cellY + gu_y;

                if (gu_y === this.topBorder && gu_x === this.nearBorder)
                {
                    if (priorLayout === undefined)
                    {
                        grid[gridX][gridY] = CellRuleCanvas.CELL_ID.clone();
                    }
                    else
                    {
                        let priorX = priorLayout.bindingBoundary.gu_x + gu_x;
                        let priorY = priorLayout.bindingBoundary.gu_y + gu_y;
                        grid[gridX][gridY] = ro_priorGrid[priorX][priorY].clone();
                    }
                }
                else if (gu_y === this.topBorder && gu_x == this.nearDots)
                {
                    if (DragAndDropGrid.getInstance().is_dragging())
                    {
                        grid[gridX][gridY] = new IconCell(COLOR_GREY, "dropLeft", CellRuleCanvas.CELL_BORDER.fillColour);
                    }
                    else
                    {
                        grid[gridX][gridY] = CellRuleCanvas.CELL_BORDER.clone();
                    }
                }
                else if (gu_y === this.topBorder && gu_x === this.farBorder)
                {
                    grid[gridX][gridY] = CellRuleCanvas.CELL_RULE_CLOSE.clone();
                }
                else if (gu_y === this.topDots && gu_x === this.nearBorder)
                {

                    if (this.memoryState === 0)
                    {
                        grid[gridX][gridY] = CellRuleCanvas.CELL_RULE_NOT_EXISTS.clone();
                    }
                    else if (this.memoryState === 1)
                    {
                        grid[gridX][gridY] = CellRuleCanvas.CELL_RULE_MEMORY_1.clone();
                    }
                    else if (this.memoryState === 2)
                    {
                        grid[gridX][gridY] = CellRuleCanvas.CELL_RULE_MEMORY_2.clone();
                    }
                    else if (this.memoryState === 3)
                    {
                        grid[gridX][gridY] = CellRuleCanvas.CELL_RULE_MEMORY_3.clone();
                    }
                    else if (this.memoryState === 4)
                    {
                        grid[gridX][gridY] = CellRuleCanvas.CELL_RULE_MEMORY_4.clone()
                    }
                    else if (this.memoryState === 5)
                    {
                        grid[gridX][gridY] = CellRuleCanvas.CELL_RULE_MEMORY_5.clone();
                    }
                    else
                    {
                        console.warn("Unexpected memoryState encountered", this.memoryState);
                    }
                }
                else if (gu_y === this.topData && gu_x === this.nearBorder)
                {
                    if (priorLayout === undefined)
                    {
                        grid[gridX][gridY] = CellRuleCanvas.MATCH_ICON.clone();
                    }
                    else
                    {
                        let priorX = priorLayout.bindingBoundary.gu_x + gu_x;
                        let priorY = priorLayout.bindingBoundary.gu_y + gu_y;

                        let matchState =  ro_priorGrid[priorX][priorY];
                        if (this.toggleMatchButton)
                        {
                            if (matchState.contentEquals(CellRuleCanvas.MATCH_ICON))
                            {
                                matchState = CellRuleCanvas.NO_MATCH_ICON.clone();
                            }
                            else
                            {
                                matchState = CellRuleCanvas.MATCH_ICON.clone();
                            }
                            this.toggleMatchButton = false;
                        }
                        grid[gridX][gridY] = matchState;
                    }
                }
                else if (gu_y === this.bottomBorder && gu_x === this.nearBorder)
                {
                    grid[gridX][gridY] = CellRuleCanvas.CELL_RULE_ADD.clone();
                }
                else if (gu_y === this.bottomBorder && gu_x === this.farBorder)
                {
                    grid[gridX][gridY] = new IconCell(COLOR_GREY, "expandArrows", "cyan");
                }
                else if (gu_x === this.nearBorder || gu_x === this.farBorder || gu_y === this.topBorder || gu_y === this.bottomBorder)
                {
                    grid[gridX][gridY] = new RectCell(COLOR_GREY, "pink")
                }
                else if ((gu_x === this.nearDots && gu_y === this.topDots) || (gu_x == this.farDots && gu_y == this.bottomDots))
                {
                    grid[gridX][gridY] = new IconCell("white", "bSlashDots");
                }
                else if ((gu_x === this.nearDots && gu_y === this.bottomDots) || (gu_x == this.farDots && gu_y == this.topDots))
                {
                    grid[gridX][gridY] = new IconCell("white", "fSlashDots")
                }
                else if (gu_x === this.nearDots || gu_x === this.farDots)
                {
                    grid[gridX][gridY] = new IconCell("white", "horizontalDots")
                }
                else if (gu_y === this.topDots || gu_y === this.bottomDots)
                {
                    grid[gridX][gridY] = new IconCell("white", "verticalDots")
                }
                else if (gu_x <= maxPriorDataX && gu_y <= maxPriorDataY && priorLayout !== undefined)
                {
                    let priorX = priorLayout.bindingBoundary.gu_x + gu_x;
                    let priorY = priorLayout.bindingBoundary.gu_y + gu_y;
                    grid[gridX][gridY] = ro_priorGrid[priorX][priorY].clone();
                }
                else if (this.preResizeGrid !== undefined &&
                         // This -3 is meant to account for the border and dots so we are only dealing with the
                         // data portion of the preResizeGrid
                         gu_x <= this.preResizeGrid.length - 3 &&
                         gu_y <= this.preResizeGrid[gu_x].length - 3)
                {
                    grid[gridX][gridY] = this.preResizeGrid[gu_x][gu_y].clone();
                }
                else
                {
                    grid[gridX][gridY] = new RectCell(COLOR_GREY, "white")
                }
            }
        }
        let layoutSubgrid = new CellRectBoundary(gu_cellX, gu_cellY, this.gu_width, this.gu_height);
        out_LayoutLookup[this.name] = new LayoutBinding(this, layoutSubgrid, grid)
        return layoutSubgrid
    }

    dataBoundaryFor(canvasBoundary: CellRectBoundary)
    {
        return new CellRectBoundary(
            (canvasBoundary.gu_x + this.nearData) as GU,
            (canvasBoundary.gu_y + this.topData) as GU,
            // Assuming bottom and right has
            // border and surrounding dots as well
            (canvasBoundary.gu_cellsWide - 4) as GU,
            (canvasBoundary.gu_cellsHigh - 4) as GU);
    }

    gridId(beforeGrid: Grid, layoutBinding: LayoutBinding)
    {
        if (! layoutBinding)
        {
            return CellRuleCanvas.CELL_ID.imageId;
        }
        let cell = beforeGrid.cellAt(
            layoutBinding.bindingBoundary.gu_x + this.topBorder as GU,
            layoutBinding.bindingBoundary.gu_y + this.nearBorder as GU
        )
        if (cell instanceof IconCell)
        {
            return cell.imageId;
        }
        else
        {
            return undefined;
        }
    }

    isMatchingInverse(grid: Grid, layoutBoundary: CellRectBoundary): boolean
    {
        if (! layoutBoundary)
        {
            return false;
        }
        let cell = grid.cellAt(
            layoutBoundary.gu_x + this.nearBorder as GU,
            layoutBoundary.gu_y + this.topData as GU
        )
        if (cell.contentEquals(CellRuleCanvas.NO_MATCH_ICON))
        {
            return true;
        }
        else if (! cell.contentEquals(CellRuleCanvas.MATCH_ICON))
        {
            console.warn("Encountered unexpected inverseMatch cell", cell, grid, layoutBoundary)
        }
        return false;
    }

    forElementsDepthFirst(iteratorCallback: (element: CellFlexElement) => void): void {
        iteratorCallback(this)
    }

    public toJson(): { name: string; className: string; state: any; }{
        return {
            name: this.name,
            className: "CellRuleCanvas",
            state: {
                gu_width: this.gu_width,
                gu_height: this.gu_height,
                toggleMatchButton: this.toggleMatchButton,
                memoryState: this.memoryState,
                name: this.name
            }
        }
    }

    public static createFromJson(version: number, name: string, jsonData: any): CellRuleCanvas
    {
        let cellRule = new CellRuleCanvas(jsonData.gu_width, jsonData.gu_height, jsonData.name)
        cellRule.memoryState = jsonData.memoryState;
        return cellRule;
    }

}