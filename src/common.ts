
import { Subgrid } from './cells/areas/SubGrid';
import {Cell} from './cells/Cell';

export const COLOR_GREY = "#CCCCCC";
// Standard small icons are 16 * 16 
// we need room for border either side and a space
// Note: If you make these larger, the background will start to show behind IconCells.
export const cellWidth = 18;
export const cellHeight = 18;

export type BoxSize = {
    width: number,
    height: number
}

export interface IDrawable {
    draw(ctxt: CanvasRenderingContext2D, cellX: number, cellY: number): {width: number, height: number};
}

export interface ICloneable
{
    clone(): any
}

export interface INamedLayout {
    name: string
}

export class GridMouseEvent
{
    constructor(
        public grid: Cell[][],
        public subgrid: Subgrid,
        public subgridOffsetGx: number,
        public subgridOffsetGy: number,
        public domEvent: MouseEvent)
    {
    }
}


export interface ISubgridMouseEventHandler
{
    mouseup(gmEvent: GridMouseEvent): void;
    mousedown(gmEvent: GridMouseEvent): void;
    mousemove(gmEvent: GridMouseEvent): void;
}

// TODO: Delete me in a subsequent commit, doesn't seem to be used
export class CellBuilder {
    constructor(public gX: number,
                public gY: number) {};

    public update(grid: Cell[][], cell: Cell): CellBuilder {
        grid[this.gX][this.gY] = cell;
        return this;
    }

    public moveRight(offset: number = 1): CellBuilder {
        return new CellBuilder(this.gX + offset, this.gY);
    }

    public offset(offsetX: number, offsetY: number) {
        return new CellBuilder(this.gX + offsetX, this.gY + offsetY);
    }
}

export function createGrid(cellsWide: number, cellsHigh: number, defaultEntry: (gX: number, gY: number) => Cell): Cell[][] {
    var arr = new Array(cellsWide)
    for (let i = 0; i < arr.length; i++) {
        arr[i] = new Array(cellsHigh);
        for (let j = 0; j < cellsHigh; j++) {
            arr[i][j] = defaultEntry(i, j);
        }
    }
    return arr;
}