
import { Subgrid } from './cells/areas/SubGrid';
import {Cell} from './cells/Cell';

export const COLOR_GREY = "#CCCCCC";
// Standard small icons are 16 * 16 
// we need room for border either side and a space
// Note: If you make these larger, the background will start to show behind IconCells.
export const cellWidth = 18;
export const cellHeight = 18;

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

export interface GridCoordinate {
    gX: number,
    gY: number
}


export interface ISubgridMouseEventHandler
{
    mouseup(gmEvent: GridMouseEvent): void;
    mousedown(gmEvent: GridMouseEvent): void;
    mousemove(gmEvent: GridMouseEvent): void;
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

