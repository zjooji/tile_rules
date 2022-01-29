import { Cell } from "../cell/Cell";
import { CellRectBoundary } from "../CellRectBoundary";
import { Grid } from "./Grid";

export class Subgrid {
    constructor(
        public grid: Grid,
        public boundary: CellRectBoundary
    )
    {
    }

    cellAtOffset(offsetGx: number, offsetGy: number): Cell
    {
        return this.boundary.cellFrom(this.grid, offsetGx, offsetGy);
    }
}