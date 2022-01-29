
import { CellRectBoundary } from './CellRectBoundary';
import {Cell} from './cell/Cell';
import { Grid } from './grid/Grid';
import { IconCell } from './cell/IconCell';

export const GRID_WIDTH: number = 90;
export const GRID_HEIGHT: number = 70;

export const COLOR_GREY = "#CCCCCC";
export const WILDCARD_CELL = new IconCell('white', 'centerDot');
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
        public grid: Grid,
        public cellArea: CellRectBoundary,
        public cellAreaOffsetGx: number,
        public cellAreaOffsetGy: number,
        public domEvent: MouseEvent)
    {
    }
}

export interface GridCoordinate {
    gX: number,
    gY: number
}


export interface ICellAreaMouseEventHandler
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


export class GridPosition {
    constructor(public x: number,
                public y: number) {};
}