"use strict"

import { createGrid, GridMouseEvent, InteractionOptions, TileEvent } from "../common";
import { COLOR_GREY, GU, GridCoordinate } from "../constants";
import { domCanvas, getEventCanvasCoordinate, editorGrid, getEditorGridCoordinate } from "../tile_rules";
import { FuncCell } from "../cell/FuncCell";
import { CellFlexElement } from "./CellFlexTypes";
import { CellRectBoundary } from "../CellRectBoundary";
import { PaintInterpolater } from "../PaintInterpolater";
import { DragAndDropGrid } from "../grid/DragAndDropGrid";
import { Grid } from "../grid/Grid";
import { IUpdateGrid } from "../grid/IUpdateGrid";
import { LayoutBinding } from "./LayoutBinding";
import { register } from "./layout_registry";
import { MouseDownOwner } from "../MouseDownOwner";
import { ILayoutMouseDownOwner } from "./ILayoutMouseDownOwner";
import { RuleElement } from "./RuleElement";

let mousemoveHandler:  ((event: MouseEvent) => void) | undefined = undefined;
let mouseupHandler: ((event: MouseEvent) => void) | undefined = undefined;

type MouseDownStatus = 'painting' | 'resizing' | 'addButtonDown' | 'closeButtonDown' | 'memoryButtonDown' | 'matchButtonDown' | 'resultTypeButtonDown' | 'na';

const NUM_RESULT_TYPES = 4;
export enum ResultType
{
    Location = 0,
    Exists,
    NotExists,
    Random
}

export const DEFAULT_CANVAS_WIDTH = 6 as GU;
export const DEFAULT_CANVAS_HEIGHT = 6 as GU;
export const CELL_RULE_CANVAS_PREFIX = 'ruleCanvas'
export class CellRuleCanvas implements IUpdateGrid, ILayoutMouseDownOwner
{

    preResizeGrid: FuncCell[][] | undefined = undefined;
    mouseDownStatus: MouseDownStatus = 'na';
    paintInterpolater:  PaintInterpolater;
    // TODO: convert memoryState to something that can load itself from the current grid (for save / load)
    memoryState: number = 0;
    toggleMatchButton: boolean = false;
    resultType: ResultType = ResultType.Location;
    public static readonly TOGGLED_MEMORY_STATES: number = 4
    public onAddEvent = new TileEvent<CellRuleCanvas>()
    public onCloseEvent = new TileEvent<CellRuleCanvas>()
    private static nextCanvasId = 0;
    constructor(
        public gu_width: GU = DEFAULT_CANVAS_WIDTH,
        public gu_height: GU = DEFAULT_CANVAS_HEIGHT,
        public defaultIdCell: FuncCell = CellRuleCanvas.CELL_ID,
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

    public static readonly CELL_ID: FuncCell = FuncCell.forImageCell(COLOR_GREY, "paintCanvas");
    private static readonly CELL_EXPAND_ARROWS: FuncCell = FuncCell.forImageCell(COLOR_GREY, "expandArrows", "cyan");
    private static readonly CELL_RULE_ADD: FuncCell = FuncCell.forImageCell(COLOR_GREY, "plusBox", "cyan");
    private static readonly CELL_RULE_CLOSE: FuncCell = FuncCell.forImageCell(COLOR_GREY, "crossBox", "cyan");
    private static readonly CELL_BORDER_BACKGROUND_COLOR = "pink";
    private static readonly CELL_BORDER: FuncCell = FuncCell.forFilledCell(COLOR_GREY, CellRuleCanvas.CELL_BORDER_BACKGROUND_COLOR);
    private static readonly CELL_BSLASH_DOTS: FuncCell = FuncCell.forImageCell("white", "bSlashDots");
    private static readonly CELL_FLSASH_DOTS: FuncCell = FuncCell.forImageCell("white", "fSlashDots");
    private static readonly CELL_HORIZ_DOTS: FuncCell = FuncCell.forImageCell("white", "horizontalDots");
    private static readonly CELL_VERT_DOTS: FuncCell = FuncCell.forImageCell("white", "verticalDots");
    private static readonly CELL_BODY_DEFAULT: FuncCell = FuncCell.forFilledCell(COLOR_GREY, "white");
    private static readonly CELL_RULE_GRID_POSITION: FuncCell = FuncCell.forImageCell("white", "gridPosition");
    public static readonly MEMORY_STATE_NOT_EXISTS: number = 0;
    public static readonly MEMORY_NONE: number = 1;
    private static readonly CELL_RULE_MEMORY_0: FuncCell = FuncCell.forImageCell("white", "memory1", "yellow");
    private static readonly CELL_RULE_MEMORY_1: FuncCell = FuncCell.forImageCell("white", "memory2", "yellow");
    private static readonly CELL_RULE_MEMORY_2: FuncCell = FuncCell.forImageCell("white", "memory3", "yellow");
    private static readonly CELL_RULE_MEMORY_3: FuncCell = FuncCell.forImageCell("white", "memory4", "yellow");
    private static readonly CELL_RULE_MEMORY_4: FuncCell = FuncCell.forImageCell("white", "memory5", "yellow");
    private static readonly MATCH_ICON = FuncCell.forImageCell(COLOR_GREY, "matchBlack")
    private static readonly NO_MATCH_ICON = FuncCell.forImageCell(COLOR_GREY, "matchWhite")
    private static readonly RESULT_LOCATION: FuncCell = FuncCell.forImageCell(COLOR_GREY, "resultsLocations", "yellow");
    private static readonly RESULT_NOT_EXISTS: FuncCell = FuncCell.forImageCell("white", "notExistsMatch", "yellow");
    private static readonly RESULT_EXISTS: FuncCell = FuncCell.forImageCell("white", "existsMatch", "yellow");
    private static readonly RESULT_RANDOM: FuncCell = FuncCell.forImageCell("white", "dice", "yellow");


    // TODO: PERF, I'm using object creation here to assign values rather than reusing objects as an experiment
    //       measure the performance impact here and possibly revert to reusing objects instead?
    updateGrid(ro_priorGrid: FuncCell[][], ro_priorLayoutLookup: {[index: string]: LayoutBinding},
               grid: FuncCell[][], gu_cellX: GU, gu_cellY: GU,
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
        let maxWriteY = 0;
        if (grid.length > 0)
        {
            maxWriteY = this.gu_height <= grid[0].length ? this.gu_height : grid[0].length;
        }
        let maxWriteX = this.gu_width <= grid.length ? this.gu_width : grid.length;
        // The 4 is to account for the border size + the dots around the outside
        for (let gu_y = 0 as GU; gu_y < maxWriteY; gu_y++)
        {
            for (let gu_x = 0 as GU; gu_x < maxWriteX; gu_x++)
            {
                let gridX = gu_cellX + gu_x;
                let gridY = gu_cellY + gu_y;

                if (gu_y === this.topBorder && gu_x === this.nearBorder)
                {
                    if (priorLayout === undefined)
                    {
                        grid[gridX][gridY] = this.defaultIdCell;
                    }
                    else
                    {
                        let priorX = priorLayout.bindingBoundary.gu_x + gu_x;
                        let priorY = priorLayout.bindingBoundary.gu_y + gu_y;
                        grid[gridX][gridY] = ro_priorGrid[priorX][priorY];
                    }
                }
                else if (gu_y === this.topBorder && gu_x == this.nearDots)
                {
                    if (DragAndDropGrid.getInstance().is_dragging())
                    {
                        grid[gridX][gridY] = FuncCell.forImageCell(COLOR_GREY, "dropLeft", CellRuleCanvas.CELL_BORDER_BACKGROUND_COLOR);
                    }
                    else
                    {
                        grid[gridX][gridY] = CellRuleCanvas.CELL_BORDER;
                    }
                }
                else if (gu_y === this.topBorder && gu_x === this.farBorder)
                {
                    grid[gridX][gridY] = CellRuleCanvas.CELL_RULE_CLOSE;
                }
                else if (gu_y === this.topDots && gu_x === this.nearBorder)
                {
                    if (this.memoryState === 0)
                    {
                        grid[gridX][gridY] = CellRuleCanvas.CELL_RULE_MEMORY_0;
                    }
                    else if (this.memoryState === 1)
                    {
                        grid[gridX][gridY] = CellRuleCanvas.CELL_RULE_MEMORY_1;
                    }
                    else if (this.memoryState === 2)
                    {
                        grid[gridX][gridY] = CellRuleCanvas.CELL_RULE_MEMORY_2;
                    }
                    else if (this.memoryState === 3)
                    {
                        grid[gridX][gridY] = CellRuleCanvas.CELL_RULE_MEMORY_3;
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
                        grid[gridX][gridY] = CellRuleCanvas.MATCH_ICON;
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
                                matchState = CellRuleCanvas.NO_MATCH_ICON;
                            }
                            else
                            {
                                matchState = CellRuleCanvas.MATCH_ICON;
                            }
                            this.toggleMatchButton = false;
                        }
                        grid[gridX][gridY] = matchState;
                    }
                }
                else if (gu_y === (this.topData + 1) && gu_x === this.nearBorder)
                {
                    let resultCell: FuncCell = CellRuleCanvas.RESULT_LOCATION;
                    if (this.resultType === ResultType.Exists)
                    {
                        resultCell = CellRuleCanvas.RESULT_EXISTS;
                    }
                    else if (this.resultType === ResultType.NotExists)
                    {
                        resultCell = CellRuleCanvas.RESULT_NOT_EXISTS;
                    }
                    else if (this.resultType === ResultType.Random)
                    {
                        resultCell = CellRuleCanvas.RESULT_RANDOM;
                    }
                    grid[gridX][gridY] = resultCell;
                }
                else if (gu_y === this.bottomBorder && gu_x === this.nearBorder)
                {
                    grid[gridX][gridY] = CellRuleCanvas.CELL_RULE_ADD;
                }
                else if (gu_y === this.bottomBorder && gu_x === this.farBorder)
                {
                    grid[gridX][gridY] = FuncCell.forImageCell(COLOR_GREY, "expandArrows", "cyan");
                }
                else if (gu_x === this.nearBorder || gu_x === this.farBorder || gu_y === this.topBorder || gu_y === this.bottomBorder)
                {
                    grid[gridX][gridY] = FuncCell.forFilledCell(COLOR_GREY, "pink")
                }
                else if ((gu_x === this.nearDots && gu_y === this.topDots) || (gu_x == this.farDots && gu_y == this.bottomDots))
                {
                    grid[gridX][gridY] = FuncCell.forImageCell("white", "bSlashDots");
                }
                else if ((gu_x === this.nearDots && gu_y === this.bottomDots) || (gu_x == this.farDots && gu_y == this.topDots))
                {
                    grid[gridX][gridY] = FuncCell.forImageCell("white", "fSlashDots")
                }
                else if (gu_x === this.nearDots || gu_x === this.farDots)
                {
                    grid[gridX][gridY] = FuncCell.forImageCell("white", "horizontalDots")
                }
                else if (gu_y === this.topDots || gu_y === this.bottomDots)
                {
                    grid[gridX][gridY] = FuncCell.forImageCell("white", "verticalDots")
                }
                else if (gu_x <= maxPriorDataX && gu_y <= maxPriorDataY && priorLayout !== undefined)
                {
                    let priorX = priorLayout.bindingBoundary.gu_x + gu_x;
                    let priorY = priorLayout.bindingBoundary.gu_y + gu_y;
                    grid[gridX][gridY] = ro_priorGrid[priorX][priorY];
                }
                else if (this.preResizeGrid !== undefined &&
                         // This -3 is meant to account for the border and dots so we are only dealing with the
                         // data portion of the preResizeGrid
                         gu_x <= this.preResizeGrid.length - 3 &&
                         gu_y <= this.preResizeGrid[gu_x].length - 3)
                {
                    grid[gridX][gridY] = this.preResizeGrid[gu_x][gu_y];
                }
                else
                {
                    grid[gridX][gridY] = FuncCell.forFilledCell(COLOR_GREY, "white")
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
            return null;
        }
        let cell = beforeGrid.cellAt(
            layoutBinding.bindingBoundary.gu_x + this.topBorder as GU,
            layoutBinding.bindingBoundary.gu_y + this.nearBorder as GU
        )
        return cell.getImageId();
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

    getResultType(grid: Grid, layoutBoundary: CellRectBoundary): ResultType
    {
        if (! layoutBoundary)
        {
            return ResultType.Location;
        }
        let cell = grid.cellAt(
            layoutBoundary.gu_x + this.nearBorder as GU,
            layoutBoundary.gu_y + this.topData + 1 as GU
        )
        if (cell.contentEquals(CellRuleCanvas.RESULT_EXISTS))
        {
            return ResultType.Exists;
        }
        else if (cell.contentEquals(CellRuleCanvas.RESULT_NOT_EXISTS))
        {
            return ResultType.NotExists
        }
        else if (cell.contentEquals(CellRuleCanvas.RESULT_RANDOM))
        {
            return ResultType.Random;
        }
        else if (! cell.contentEquals(CellRuleCanvas.RESULT_LOCATION))
        {
            console.warn("Encountered unexpected ResultType cell", cell, grid, layoutBoundary)
        }
        return ResultType.Location;
    }

    forElementsDepthFirst(iteratorCallback: (element: CellFlexElement) => undefined|boolean): undefined|boolean {
        return iteratorCallback(this)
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

    onLayoutMouseDown(grid: Grid, layoutArea: CellRectBoundary, gridCoordinate: GridCoordinate): CellRuleCanvas|null
    {
        let internalCoordinate = layoutArea.toInternalCoordinate(gridCoordinate);
        console.log("CellRuleCanvas.onMouseDown")
        if (internalCoordinate === null)
        {
            return null;
        }
        if ( internalCoordinate.gY === this.bottomBorder && internalCoordinate.gX === this.farBorder)
        {
            console.log("CellRuleCanvas resizing")
            this.mouseDownStatus = 'resizing';
            this.preResizeGrid = createGrid(this.gu_width, this.gu_height, (gX: number, gY: number) => {
                let x = (layoutArea.gu_x + gX) as GU;
                let y = (layoutArea.gu_y + gY) as GU;
                return grid.cellAt(x, y)
            });
            return this;
        }
        if (internalCoordinate.gX === this.topBorder && internalCoordinate.gY === this.nearBorder)
        {
            // Painting
            console.log("CellRuleCanvas.onMouseDown for the topLeft coordinae")
            return null;
        }
        if ( internalCoordinate.gY === this.bottomBorder && internalCoordinate.gX === this.nearBorder)
        {
            console.log("addButton down")
            this.mouseDownStatus = 'addButtonDown';
            return this;
        }
        if (internalCoordinate.gY === this.topBorder && internalCoordinate.gX === this.farBorder)
        {
            console.log("closeButton down")
            this.mouseDownStatus = 'closeButtonDown'
            return this;
        }
        if (internalCoordinate.gY === this.topDots && internalCoordinate.gX === this.nearBorder)
        {
            console.log("memoryButton down");
            this.mouseDownStatus = 'memoryButtonDown';
            return this;
        }
        if (internalCoordinate.gY === this.topData && internalCoordinate.gX === this.nearBorder)
        {
            console.log("match button down");
            this.mouseDownStatus = 'matchButtonDown';
            return this;
        }
        if (internalCoordinate.gY === (this.topData + 1) && internalCoordinate.gX === this.nearBorder)
        {
            console.log("result type down");
            this.mouseDownStatus = 'resultTypeButtonDown';
            return this;
        }
        if (internalCoordinate.gX >= this.nearData && internalCoordinate.gX <= this.farData &&
            internalCoordinate.gY >= this.topData && internalCoordinate.gY <= this.bottomData)
        {
            // Painting
            console.log("CellRuleCangas.onMouseDown in the data area");
            return null;
        }
        return null;
    }

    onLayoutMouseMove(grid: Grid, layoutArea: CellRectBoundary, gridCoordinate: GridCoordinate)
    {
        console.debug("CellRuleCanvas.onLayoutMouseMove()", gridCoordinate);
        if (this.mouseDownStatus == "resizing" && gridCoordinate !== null)
        {
            let gXOffset: GU = gridCoordinate.gX - layoutArea.gu_x as GU;
            let gYOffset: GU = gridCoordinate.gY - layoutArea.gu_y as GU;

            // Note: the substition for 4 here is to make sure the rule grid is at least 3 squares wide to leave room
            //       for the border on both sides and the dots on both sides and 1 for the rule itself
            let newGridWidth = this.gu_width + ( (gXOffset < 4 ? 4: gXOffset) - this.farBorder);
            let newGridHeight = this.gu_height + ( (gYOffset < 4 ? 4: gYOffset) - this.bottomBorder);
            if (this.gu_width != newGridWidth || this.gu_height !== newGridHeight)
            {
                console.debug("grid dimensions changed gridWidth: " + this.gu_width + "->" + newGridWidth + ", gridHeight: " + this.gu_height + "->" + newGridHeight)
            }
            this.gu_width = newGridWidth as GU;
            this.gu_height = newGridHeight as GU;
        }
    }

    onLayoutMouseUp(grid: Grid, layoutArea: CellRectBoundary, gridCoordinate: GridCoordinate)
    {
        let internalCoordinate = layoutArea.toInternalCoordinate(gridCoordinate)
        console.debug("CellRuleCanvas.onLayoutMouseUp()", gridCoordinate);
        if (internalCoordinate === null)
        {
            console.log("Skipping because null internalCoordinate");
        }
        else if (this.mouseDownStatus === 'addButtonDown' &&
            !DragAndDropGrid.getInstance().is_dragging() &&
            internalCoordinate.gY === this.bottomBorder &&
            internalCoordinate.gX === this.nearBorder)
        {
            console.log("addButton clicked")
            this.onAddEvent.dispatchEvent(this);
        }
        else if (this.mouseDownStatus === 'closeButtonDown' &&
                 !DragAndDropGrid.getInstance().is_dragging() &&
                 internalCoordinate.gY === this.topBorder &&
                 internalCoordinate.gX === this.farBorder)
        {
            console.log("closeButton clicked");
            this.onCloseEvent.dispatchEvent(this);
        }
        else if (this.mouseDownStatus === 'memoryButtonDown' &&
                !DragAndDropGrid.getInstance().is_dragging() &&
                internalCoordinate.gY === this.topDots &&
                internalCoordinate.gX === this.nearBorder)
        {
            console.log("memoryState clicked");
            this.memoryState = (this.memoryState + 1) % CellRuleCanvas.TOGGLED_MEMORY_STATES;
        }
        else if (this.mouseDownStatus === 'matchButtonDown' &&
                 !DragAndDropGrid.getInstance().is_dragging() &&
                 internalCoordinate.gY === this.topData &&
                 internalCoordinate.gX === this.nearBorder)
        {
            console.log("matchButton clicked")
            this.toggleMatchButton = ! this.toggleMatchButton;
        }
        else if (this.mouseDownStatus === 'resultTypeButtonDown' &&
                 !DragAndDropGrid.getInstance().is_dragging() &&
                 internalCoordinate.gY === (this.topData + 1) &&
                 internalCoordinate.gX === this.nearBorder)
        {
            console.log("resultTypeButton clicked");
            this.resultType = (this.resultType.valueOf() + 1) % NUM_RESULT_TYPES;
        }
        this.mouseDownStatus = null;
    }

    getValidLayoutInteractions(grid: Grid, layoutArea: CellRectBoundary, gridCoordinate: GridCoordinate): InteractionOptions {
        let internalCoordinate = layoutArea.toInternalCoordinate(gridCoordinate);
        console.log("CellRuleCanvas.getValidLayoutInteractions")
        if (internalCoordinate === null)
        {
            return InteractionOptions.None;
        }
        if ( internalCoordinate.gY === this.bottomBorder && internalCoordinate.gX === this.farBorder)
        {
            return InteractionOptions.Click;
        }
        if (internalCoordinate.gX === this.topBorder && internalCoordinate.gY === this.nearBorder)
        {
            // Painting
            return InteractionOptions.PaintGridId;
        }
        if ( internalCoordinate.gY === this.bottomBorder && internalCoordinate.gX === this.nearBorder)
        {
            return InteractionOptions.Click;
        }
        if (internalCoordinate.gY === this.topBorder && internalCoordinate.gX === this.farBorder)
        {
            return InteractionOptions.Click;
        }
        if (internalCoordinate.gY === this.topDots && internalCoordinate.gX === this.nearBorder)
        {
            return InteractionOptions.Click;
        }
        if (internalCoordinate.gY === this.topData && internalCoordinate.gX === this.nearBorder)
        {
            return InteractionOptions.Click;
        }
        if (internalCoordinate.gX >= this.nearData && internalCoordinate.gX <= this.farData &&
            internalCoordinate.gY >= this.topData && internalCoordinate.gY <= this.bottomData)
        {
            // Painting
            console.log("CellRuleCangas.onMouseDown in the data area");
            return InteractionOptions.PaintBorder | InteractionOptions.PaintCell;
        }
        return InteractionOptions.None;
    }

}