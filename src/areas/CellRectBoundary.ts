"use strict"

import { px_cellHeight, px_cellWidth, GridCoordinate, GU } from "../constants";
import { FuncCell } from "../cell/FuncCell";

export class CellRectBoundary {

    constructor(public x: GU,
                public y: GU,
                public cellsWide: GU,
                public cellsHigh: GU) {};

    topRight(): GridCoordinate {
        return {
            gX: (this.x + this.cellsWide) as GU,
            gY: this.y
        };
    }

    bottomLeft(): GridCoordinate {
        return {
            
            gX: this.x,
            gY: (this.y + this.cellsHigh) as GU
        };
    }

    bottomRight(): GridCoordinate {
        return {
            gX: (this.x + this.cellsWide) as GU,
            gY: (this.y + this.cellsHigh) as GU
        }
    }

    cellAt(grid: FuncCell[][], xOffset: number, yOffset:number): FuncCell {
        this.throwIfOutOfBounds(xOffset, yOffset)
        return grid[this.x + xOffset][this.y + yOffset];
    }

    update(grid: FuncCell[][], xOffset: number, yOffset: number, cell: FuncCell)
    {
        this.throwIfOutOfBounds(xOffset, yOffset);
        grid[this.x + xOffset][this.y + yOffset] = cell;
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

    public matchingCell(grid: FuncCell[][], pX: number, pY: number): FuncCell | null {
        let leftPx = this.x * px_cellWidth;
        let rightPx = leftPx + this.cellsWide * px_cellWidth - 1;
        let cellX: number, cellY: number;
        if (pX >= leftPx && pX < rightPx) {
            cellX = this.x + Math.floor((pX - leftPx) / px_cellWidth);
        }
        else {
            return null;
        }
        let topPx = this.y * px_cellHeight;
        let botPx = topPx + this.cellsHigh * px_cellHeight;
        if (pY >= topPx && pY < botPx) {
            cellY = this.y + Math.floor((pY - topPx) / px_cellHeight);
        }
        else {
            return null;
        }
        return grid[cellX][cellY];
    }

    public gAbsoluteX(pX: number): number
    {
        return Math.floor(pX / px_cellWidth);
    }

    public gAbsoluteY(pY: number): number
    {
        return Math.floor(pY / px_cellHeight);
    }

    public gOffsetX(pX: number): number
    {
        let leftPx = this.x * px_cellWidth;
        return Math.floor((pX - leftPx) / px_cellWidth);
    }

    public gOffsetY(pY: number): number
    {
        let topPx = this.y * px_cellHeight;
        return Math.floor((pY - topPx) / px_cellHeight);
    }
};
