import { Cell } from "../cell/Cell";
import { CellRectBoundary } from "../CellRectBoundary";
import { GU } from "../common";
import { LayoutBinding } from "../layout/LayoutBinding";

export interface IUpdateGrid
{
    updateGrid(ro_priorGrid: Cell[][], ro_priorLayoutLookup: {[index: string]: LayoutBinding},
               grid: Cell[][], gu_cellX: GU, gu_cellY: GU,
               out_LayoutLookup: {[index: string]: LayoutBinding}): CellRectBoundary;
}