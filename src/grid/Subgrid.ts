import { Cell } from "../cell/Cell";
import { CellRectBoundary } from "../CellRectBoundary";
import { GU } from "../common";
import { Grid } from "./Grid";

export class Subgrid {
    constructor(
        public grid: Grid,
        public boundary: CellRectBoundary
    )
    {
    }

    cellAtOffset(gu_offsetX: GU, gu_offsetY: GU): Cell
    {
        return this.boundary.cellFrom(this.grid, gu_offsetX, gu_offsetY);
    }
}