"use strict"

import { createGrid, COLOR_GREY, GridMouseEvent } from "../common";
import { domCanvas, paintCell, screenGrid, screenGridCoordinate } from "../tile_rules";
import { Cell, LayoutBinding, IUpdateGrid } from "../cell/Cell";
import { IconCell } from "../cell/IconCell";
import { RectCell } from "../cell/RectCell";
import { CellLayout } from "./CellLayout";
import { CellFlexContainer, CellFlexDirection } from "./CellFlexContainer";
import { CellRectBoundary } from "../CellRectBoundary";

let mousemoveHandler:  ((event: MouseEvent) => void) | undefined = undefined;
let mouseupHandler: ((event: MouseEvent) => void) | undefined = undefined;

type MouseDownStatus = 'painting' | 'resizing' | 'na';

export class CellRuleCanvas extends CellLayout implements IUpdateGrid
{

    preResizeGrid: Cell[][] | undefined = undefined;
    mouseDownStatus: MouseDownStatus = 'na';


    constructor(
        public gridWidth: number,
        public gridHeight: number,
        public name: string | undefined = undefined)
    {
        super(name);
    }

    get nearBorder() { return 0; };
    get farBorder() { return this.gridWidth - 1; };
    get nearDots() { return 1; };
    get farDots() { return this.gridWidth - 2; };
    get topBorder() { return 0; };
    get bottomBorder() { return this.gridHeight - 1; };
    get topDots() { return 1; };
    get bottomDots() { return this.gridHeight - 2; };
    get nearData() { return 2; };
    get farData() { return this.gridWidth - 3; };
    get topData() { return 2; };
    get bottomData() { return this.gridHeight - 3; };

    private static readonly CELL_ID: RectCell = new RectCell(COLOR_GREY, "yellow");
    private static readonly CELL_EXPAND_ARROWS: IconCell = new IconCell(COLOR_GREY, "expandArrows", "cyan");
    private static readonly CELL_BORDER: RectCell = new RectCell(COLOR_GREY, "pink");
    private static readonly CELL_BSLASH_DOTS: IconCell = new IconCell("white", "bSlashDots");
    private static readonly CELL_FLSASH_DOTS: IconCell = new IconCell("white", "fSlashDots");
    private static readonly CELL_HORIZ_DOTS: IconCell = new IconCell("white", "horizontalDots");
    private static readonly CELL_VERT_DOTS: IconCell = new IconCell("white", "verticalDots");
    private static readonly CELL_BODY_DEFAULT: RectCell = new RectCell(COLOR_GREY, "white");


    
    mousedown(gmEvent: GridMouseEvent)
    {
        if ( gmEvent.cellAreaOffsetGy === this.bottomBorder && gmEvent.cellAreaOffsetGx === this.farBorder)
        {
            this.mouseDownStatus = 'resizing';
            this.preResizeGrid = createGrid(this.gridWidth, this.gridHeight, (gX: number, gY: number) => {
                let x = gmEvent.cellArea.x + gX;
                let y = gmEvent.cellArea.y + gY;
                return gmEvent.grid.cellAt(x, y).clone()
            });
        }
        else if (gmEvent.cellAreaOffsetGx >= this.nearData && gmEvent.cellAreaOffsetGx <= this.farData &&
                 gmEvent.cellAreaOffsetGy >= this.topData && gmEvent.cellAreaOffsetGy <= this.bottomData)
        {
            this.mouseDownStatus = 'painting';

            paintCell(gmEvent.domEvent, screenGridCoordinate(gmEvent.domEvent), screenGrid)
        }

        if (mouseupHandler)
        {
            throw "registering multiple mouseup handlers currently unsupported";
        }
        mouseupHandler = (event: MouseEvent) => {
            this.mouseup(event);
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

    mouseup(e: MouseEvent)
    {
        console.log("mouseup called", e)
        if (this.mouseDownStatus === 'resizing')
        {
            this.preResizeGrid = undefined;
        }
        this.mouseDownStatus = null;
        document.removeEventListener("mouseup", mouseupHandler);
        mouseupHandler = undefined;
        domCanvas.removeEventListener("mousemove", mousemoveHandler)
        mousemoveHandler = undefined;
    }

    mousemove(e: MouseEvent, cellArea: CellRectBoundary)
    {
        console.log("mousemove", e)
        if (this.mouseDownStatus !== 'na')
        {
            let canvasPx = e.x - domCanvas.getBoundingClientRect().x;
            let canvasPy = e.y - domCanvas.getBoundingClientRect().y;
            let offsetGx = cellArea.gOffsetX(canvasPx);
            let offsetGy = cellArea.gOffsetY(canvasPy);
            if (this.mouseDownStatus === 'resizing')
            {
                // Note: the substition for 4 here is to make sure the rule grid is at least 3 squares wide to leave room
                //       for the border on both sides and the dots on both sides and 1 for the rule itself
                let newGridWidth = this.gridWidth + ( (offsetGx < 4 ? 4: offsetGx) - this.farBorder);
                let newGridHeight = this.gridHeight + ( (offsetGy < 4 ? 4: offsetGy) - this.bottomBorder);
                if (this.gridWidth != newGridWidth || this.gridHeight !== newGridHeight)
                {
                    console.debug("grid dimensions changed gridWidth: " + this.gridWidth + "->" + newGridWidth + ", gridHeight: " + this.gridHeight + "->" + newGridHeight)
                }
                this.gridWidth = newGridWidth;
                this.gridHeight = newGridHeight;
            }
            else if (this.mouseDownStatus === 'painting')
            {
                paintCell(e, screenGridCoordinate(e), screenGrid);
            }
            else
            {
                throw "Unexpected mouseDownStatus encountered " + this.mouseDownStatus;
            }
        }
    }

    // TODO: PERF, I'm using object creation here to assign values rather than reusing objects as an experiment
    //       measure the performance impact here and possibly revert to reusing objects instead?
    updateGrid(ro_priorGrid: Cell[][], ro_priorLayoutLookup: {[index: string]: LayoutBinding},
               grid: Cell[][], cellX: number, cellY: number,
               out_LayoutLookup: {[index: string]: LayoutBinding}): CellRectBoundary
    {
        let priorLayout = ro_priorLayoutLookup[this.name]
        let maxPriorDataX = -1;
        let maxPriorDataY = -1;
        if (priorLayout)
        {
            maxPriorDataX = priorLayout.bindingBoundary.cellsWide - 3;
            maxPriorDataY = priorLayout.bindingBoundary.cellsHigh - 3;
        }
        // The 4 is to account for the border size + the dots around the outside
        for (let y = 0; y < this.gridHeight; y++)
        {
            let newRuleColumns = new CellFlexContainer(CellFlexDirection.Row)
            for (let x = 0; x < this.gridWidth; x++)
            {
                let gridX = cellX + x;
                let gridY = cellY + y;

                if (y === this.topBorder && x === this.nearBorder)
                {
                    grid[gridX][gridY] = new RectCell(COLOR_GREY, "yellow");
                }
                else if (y === this.bottomBorder && x === this.farBorder)
                {
                    grid[gridX][gridY] = new IconCell(COLOR_GREY, "expandArrows", "cyan");
                }
                else if (x === this.nearBorder || x === this.farBorder || y === this.topBorder || y === this.bottomBorder)
                {
                    grid[gridX][gridY] = new RectCell(COLOR_GREY, "pink")
                }
                else if ((x === this.nearDots && y === this.topDots) || (x == this.farDots && y == this.bottomDots))
                {
                    grid[gridX][gridY] = new IconCell("white", "bSlashDots");
                }
                else if ((x === this.nearDots && y === this.bottomDots) || (x == this.farDots && y == this.topDots))
                {
                    grid[gridX][gridY] = new IconCell("white", "fSlashDots")
                }
                else if (x === this.nearDots || x === this.farDots)
                {
                    grid[gridX][gridY] = new IconCell("white", "horizontalDots")
                }
                else if (y === this.topDots || y === this.bottomDots)
                {
                    grid[gridX][gridY] = new IconCell("white", "verticalDots")
                }
                else if (x <= maxPriorDataX && y <= maxPriorDataY && priorLayout !== undefined)
                {
                    let priorX = priorLayout.bindingBoundary.x + x;
                    let priorY = priorLayout.bindingBoundary.y + y;
                    grid[gridX][gridY] = ro_priorGrid[priorX][priorY].clone();
                }
                else if (this.preResizeGrid !== undefined &&
                         // This -3 is meant to account for the border and dots so we are only dealing with the
                         // data portion of the preResizeGrid
                         x <= this.preResizeGrid.length - 3 &&
                         y <= this.preResizeGrid[x].length - 3)
                {
                    grid[gridX][gridY] = this.preResizeGrid[x][y].clone();
                }
                else
                {
                    grid[gridX][gridY] = new RectCell(COLOR_GREY, "white")
                }
            }
        }
        let layoutSubgrid = new CellRectBoundary(cellX, cellY, this.gridWidth, this.gridHeight);
        out_LayoutLookup[this.name] = new LayoutBinding(this, layoutSubgrid, grid)
        return layoutSubgrid
    }

    dataSubgridFor(cellArea: CellRectBoundary)
    {
        return new CellRectBoundary(
            cellArea.x + this.nearData,
            cellArea.y + this.topData,
            // Assuming bottom and right has
            // border and surrounding dots as well
            cellArea.cellsWide - 4,
            cellArea.cellsHigh - 4);
    }

}