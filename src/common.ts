
import { CellRectBoundary } from './CellRectBoundary';
import {Cell} from './cell/Cell';
import { Grid } from './grid/Grid';
import { IconCell } from './cell/IconCell';

export const GRID_WIDTH: GU = 90 as GU;
export const GRID_HEIGHT: GU = 70 as GU;

export const COLOR_GREY = "#CCCCCC";
export const WILDCARD_CELL = new IconCell('white', 'centerDot');
// Standard small icons are 16 * 16 
// we need room for border either side and a space
// Note: If you make these larger, the background will start to show behind IconCells.
export const px_cellWidth: PX = 18 as PX;
export const px_cellHeight: PX = 18 as PX;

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

// Short for pixels, so I can clearly separate use
// of pixels vs grid units
export type PX = number & {__brand: "PX"}

// Short for GridUnit so I don't accidentally
// Mess up and mix grid units with pixel units
export type GU = number & {__brand: "GU"}

export interface GridCoordinate {
    gX: GU,
    gY: GU
}

export class GridMouseEvent
{
    constructor(
        public grid: Grid,
        public cellArea: CellRectBoundary,
        public cellAreaOffset: GridCoordinate,
        public domEvent: MouseEvent)
    {
    }
}

export interface ICellAreaMouseEventHandler
{
    mouseup(gmEvent: GridMouseEvent): void;
    mousedown(gmEvent: GridMouseEvent): void;
    mousemove(gmEvent: GridMouseEvent): void;
}

export function createGrid(cellsWide: GU, cellsHigh: GU, defaultEntry: (gX: GU, gY: GU) => Cell): Cell[][] {
    var arr = new Array(cellsWide)
    for (let i = 0; i < arr.length; i++) {
        arr[i] = new Array(cellsHigh);
        for (let j = 0; j < cellsHigh; j++) {
            arr[i][j] = defaultEntry(i as GU, j as GU);
        }
    }
    return arr;
}
