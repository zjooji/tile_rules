"use strict"

import { px_cellHeight, px_cellWidth, GU, PX, GridCoordinate } from "./constants";
import { FuncCell } from "./cell/FuncCell";
import { Grid } from "./grid/Grid";
import { CanvasCoordinate } from "./tile_rules";
import { GridMouseEvent } from "./common";


export class CellRectBoundary {

    constructor(public gu_x: GU,
                public gu_y: GU,
                public gu_cellsWide: GU,
                public gu_cellsHigh: GU) {};

    topRight(): GridCoordinate {
        return {
            gX: (this.gu_x + this.gu_cellsWide - 1) as GU,
            gY: this.gu_y
        };
    }

    bottomLeft(): GridCoordinate {
        return {
            gX: this.gu_x,
            gY: (this.gu_y + this.gu_cellsHigh - 1) as GU
        };
    }

    bottomRight(): GridCoordinate {
        return {
            gX: (this.gu_x + this.gu_cellsWide - 1) as GU,
            gY: (this.gu_y + this.gu_cellsHigh - 1) as GU
        }
    }

    // IMPORT ISSUE?: This reference to grid is likely problematic and makes it more
    //         difficult to understand some of the occasional circular import issues,
    //         probably should replace this function with something that returns a
    //         coordinate and then add a function to grid which means the result
    //         can be passed through directly to cellAt
    cellFrom(grid: Grid, xOffset: GU, yOffset: GU): FuncCell {
        this.throwIfOutOfBounds(xOffset, yOffset)
        return grid.cellAt(
            (this.gu_x + xOffset) as GU,
            (this.gu_y + yOffset) as GU)
    }

    forEachGU(handler: (gX: GU, gY: GU) => boolean|void)
    {
        for (let offsetX = 0 as GU; offsetX < this.gu_cellsWide; offsetX = offsetX + 1 as GU)
        {
            for (let offsetY = 0 as GU; offsetY < this.gu_cellsHigh; offsetY = offsetY + 1 as GU)
            {
                handler(offsetX + this.gu_x as GU, offsetY + this.gu_y as GU)
            }
        }
    }

    //TODO: change to updateOffset or somethign
    update(grid: Grid, xOffset: GU, yOffset: GU, cell: FuncCell)
    {
        this.throwIfOutOfBounds(xOffset, yOffset);
        let gX = this.gu_x + xOffset;
        let gY = this.gu_y + yOffset;
        grid.update(gX, gY, cell);
    }

    size()
    {
        return this.gu_cellsWide * this.gu_cellsHigh;
    }

    private throwIfOutOfBounds(xOffset: GU, yOffset: GU)
    {
        if (xOffset > this.gu_cellsWide || xOffset < 0)
        {
            throw `X offset ${xOffset}, out of bounds width is ${this.gu_cellsWide}`
        }
        if (yOffset > this.gu_cellsHigh || xOffset < 0)
        {
            throw `Y offset ${yOffset}, out of bounds width is ${this.gu_cellsHigh}`
        }
    }

    public relativeGridCoordinate(canvasCoordinate: CanvasCoordinate): GridCoordinate|null
    {
        let px_left: PX = (this.gu_x * px_cellWidth) as PX;
        // TODO: Used to -1 px from here not sure if we need it back
        let px_right: PX = (px_left + this.gu_cellsWide * px_cellWidth) as PX;
        let gu_x: GU, gu_y: GU;
        if (canvasCoordinate.cX >= px_left && canvasCoordinate.cX < px_right) {
            gu_x = Math.floor((canvasCoordinate.cX - px_left) / px_cellWidth) as GU;
        }
        else {
            return null;
        }
        let px_top = this.gu_y * px_cellHeight;
        let px_bot = px_top + this.gu_cellsHigh * px_cellHeight;
        if (canvasCoordinate.cY >= px_top && canvasCoordinate.cY < px_bot) {
            gu_y = Math.floor((canvasCoordinate.cY - px_top) / px_cellHeight) as GU;
        }
        else {
            return null;
        }
        return {gX: gu_x, gY: gu_y}
    }

    public absoluteGridCoordinate(canvasCoordinate: CanvasCoordinate): GridCoordinate
    {
        let gridCoordinate = this.relativeGridCoordinate(canvasCoordinate);
        if (gridCoordinate == null)
        {
            return null;
        }
        gridCoordinate.gX = (gridCoordinate.gX + this.gu_x) as GU;
        gridCoordinate.gY = (gridCoordinate.gY + this.gu_y) as GU;
        return gridCoordinate
    }

    public toInternalCoordinate(gridCoordinate: GridCoordinate): GridCoordinate|null
    {
        if (gridCoordinate === null ||
            gridCoordinate.gX < this.gu_x || gridCoordinate.gX >= this.gu_x + this.gu_cellsWide ||
            gridCoordinate.gY < this.gu_y || gridCoordinate.gY >= this.gu_y + this.gu_cellsHigh)
        {
            return null;
        }
        return {gX: (gridCoordinate.gX - this.gu_x) as GU, gY: (gridCoordinate.gY - this.gu_y) as GU}
    }

    public toExternalCoordinate(gridCoordinate: GridCoordinate): GridCoordinate|null
    {
        return {gX: (gridCoordinate.gX + this.gu_x) as GU, gY: (gridCoordinate.gY + this.gu_y) as GU}
    }

    public matchingCell(grid: Grid, canvasCoordinate: CanvasCoordinate): FuncCell | null {
        let gridCoordinate = this.absoluteGridCoordinate(canvasCoordinate)
        if (gridCoordinate === null)
        {
            return null;
        }
        else
        {
            return grid.cellAt(gridCoordinate.gX, gridCoordinate.gY);
        }
    }

    public matchingGridCell(grid: Grid, gridCoordinate: GridCoordinate): FuncCell | null {
        if (gridCoordinate === null)
        {
            return null;
        }
        else
        {
            return grid.cellAt(gridCoordinate.gX, gridCoordinate.gY);
        }
    }

    public gridCoordinateAtPXOffset(offset: CanvasCoordinate): GridCoordinate
    {
        let leftPx: PX = (this.gu_x * px_cellWidth) as PX;
        let topPx: PX = (this.gu_y * px_cellHeight) as PX;
        return {
            gX: Math.floor((offset.cX - leftPx) / px_cellWidth) as GU,
            gY: Math.floor((offset.cY - topPx) / px_cellHeight) as GU
        };
    }

    public contains(gridCoordinate: GridCoordinate): boolean
    {
        return (
            gridCoordinate.gX >= this.gu_x && gridCoordinate.gX < (this.gu_x + this.gu_cellsWide) &&
            gridCoordinate.gY >= this.gu_y && gridCoordinate.gY < (this.gu_y + this.gu_cellsHigh)
        )
    }

    public toJson(): any
    {
        return {
            gu_x: this.gu_x,
            gu_y: this.gu_y,
            gu_cellsHigh: this.gu_cellsHigh,
            gu_cellsWide: this.gu_cellsWide
        }
    }

    public static createFromJson(version: number, jsonData: any): CellRectBoundary
    {
        if ((typeof jsonData.gu_x) !== "number" || (typeof jsonData.gu_y) !== "number" ||
            (typeof jsonData.gu_cellsWide) !== "number" || (typeof jsonData.gu_cellsHigh) !== "number")
        {
            console.error("Unrecognised CellRectBoundary", jsonData);
            throw "Unrecognised jsonData in CellRectBoundary.createFromJson";
        }
        Object.setPrototypeOf(jsonData, CellRectBoundary.prototype)
        return jsonData;
    }
};
