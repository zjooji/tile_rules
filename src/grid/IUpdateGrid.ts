import { CellRectBoundary } from "../CellRectBoundary";
import { FuncCell } from "../cell/FuncCell";
import { GU } from "../constants";
import { LayoutBinding } from "../layout/LayoutBinding";

export interface IUpdateGrid
{
    updateGrid(ro_priorGrid: FuncCell[][], ro_priorLayoutLookup: {[index: string]: LayoutBinding},
               grid: FuncCell[][], gu_cellX: GU, gu_cellY: GU,
               out_LayoutLookup: {[index: string]: LayoutBinding}): CellRectBoundary;
}