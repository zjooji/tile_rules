"use strict"

import { cellHeight, cellWidth, GridCoordinate } from "./common";
import { Cell } from "./cell/Cell";
import { Grid } from "./grid/Grid";
import { GridPosition } from "../dist/src/common";

export class CellRectBoundary {

    constructor(public x: number,
                public y: number,
                public cellsWide: number,
                public cellsHigh: number) {};

    topRight(): GridCoordinate {
        return {
            gX: this.x + this.cellsWide,
            gY: this.y
        };
    }

    bottomLeft(): GridCoordinate {
        return {
            
            gX: this.x,
            gY: this.y + this.cellsHigh
        };
    }

    bottomRight(): GridCoordinate {
        return {
            gX: this.x + this.cellsWide,
            gY: this.y + this.cellsHigh
        }
    }

    cellFrom(grid: Grid, xOffset: number, yOffset:number): Cell {
        this.throwIfOutOfBounds(xOffset, yOffset)
        return grid.cellAt(this.x + xOffset, this.y + yOffset)
    }

    //TODO: change to updateOffset or somethign
    update(grid: Grid, xOffset: number, yOffset: number, cell: Cell)
    {
        this.throwIfOutOfBounds(xOffset, yOffset);
        let gX = this.x + xOffset;
        let gY = this.y + yOffset;
        grid.update(gX, gY, cell);
    }

    size()
    {
        return this.cellsWide * this.cellsHigh;
    }

    private throwIfOutOfBounds(xOffset: number, yOffset: number)
    {
        if (xOffset > this.cellsWide || xOffset < 0)
        {
            throw `X offset ${xOffset}, out of bounds width is ${this.cellsWide}`
        }
        if (yOffset > this.cellsHigh || xOffset < 0)
        {
            throw `Y offset ${yOffset}, out of bounds width is ${this.cellsHigh}`
        }
    }

    public relativeGridCoordinate(grid: Grid, pX: number, pY: number)
    {
        let leftPx = this.x * cellWidth;
        let rightPx = leftPx + this.cellsWide * cellWidth - 1;
        let cellX: number, cellY: number;
        if (pX >= leftPx && pX < rightPx) {
            cellX = Math.floor((pX - leftPx) / cellWidth);
        }
        else {
            return null;
        }
        let topPx = this.y * cellHeight;
        let botPx = topPx + this.cellsHigh * cellHeight;
        if (pY >= topPx && pY < botPx) {
            cellY = Math.floor((pY - topPx) / cellHeight);
        }
        else {
            return null;
        }
        return {gX: cellX, gY: cellY}
    }

    public absoluteGridCoordinate(grid: Grid, pX: number, pY: number): GridCoordinate
    {
        let gridCoordinate = this.relativeGridCoordinate(grid, pX, pY);
        if (gridCoordinate == null)
        {
            return null;
        }
        gridCoordinate.gX += this.x;
        gridCoordinate.gY += this.y;
        return gridCoordinate
    }

    public matchingCell(grid: Grid, pX: number, pY: number): Cell | null {
        let gridCoordinate = this.absoluteGridCoordinate(grid, pX, pY)
        if (gridCoordinate === null)
        {
            return null;
        }
        else
        {
            return grid.cellAt(gridCoordinate.gX, gridCoordinate.gY);
        }
    }

    public gAbsoluteX(pX: number): number
    {
        return Math.floor(pX / cellWidth);
    }

    public gAbsoluteY(pY: number): number
    {
        return Math.floor(pY / cellHeight);
    }

    public gOffsetX(pX: number): number
    {
        let leftPx = this.x * cellWidth;
        return Math.floor((pX - leftPx) / cellWidth);
    }

    public gOffsetY(pY: number): number
    {
        let topPx = this.y * cellHeight;
        return Math.floor((pY - topPx) / cellHeight);
    }
};
