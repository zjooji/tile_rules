"use strict"

import { cellHeight, cellWidth, GridCoordinate } from "../../common";
import { Cell } from "../Cell";

export class Subgrid {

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

    cellAt(grid: Cell[][], xOffset: number, yOffset:number): Cell {
        this.throwIfOutOfBounds(xOffset, yOffset)
        return grid[this.x + xOffset][this.y + yOffset];
    }

    update(grid: Cell[][], xOffset: number, yOffset: number, cell: Cell)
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

    eachSubgridCell(grid: Cell[][], gridIndex: (sgX: number, sgY: number, cell: Cell) => boolean|void) {
        for (let gX = this.x; gX < this.x + this.cellsWide; gX++) {
            for (let gY = this.y; gY < this.y + this.cellsHigh; gY++) {
                let cell = grid[gX][gY];
                let result = gridIndex(gX - this.x, gY - this.y, cell);
                if (result === false)
                {
                    return;
                }
            }
        }
    }

    public matchingCell(grid: Cell[][], pX: number, pY: number): Cell | null {
        let leftPx = this.x * cellWidth;
        let rightPx = leftPx + this.cellsWide * cellWidth - 1;
        let cellX: number, cellY: number;
        if (pX >= leftPx && pX < rightPx) {
            cellX = this.x + Math.floor((pX - leftPx) / cellWidth);
        }
        else {
            return null;
        }
        let topPx = this.y * cellHeight;
        let botPx = topPx + this.cellsHigh * cellHeight;
        if (pY >= topPx && pY < botPx) {
            cellY = this.y + Math.floor((pY - topPx) / cellHeight);
        }
        else {
            return null;
        }
        return grid[cellX][cellY];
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
