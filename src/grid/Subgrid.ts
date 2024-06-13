import { CellRectBoundary } from "../CellRectBoundary";
import { FuncCell } from "../cell/FuncCell";
import { GU } from "../constants";
import { getSubgridById } from "./grid_provider";
import { Grid } from "./Grid";

export class Subgrid {
    constructor(
        public grid: Grid,
        public boundary: CellRectBoundary
    )
    {
    }

    cellAtOffset(gu_offsetX: GU, gu_offsetY: GU): FuncCell
    {
        return this.boundary.cellFrom(this.grid, gu_offsetX, gu_offsetY);
    }

    public toJson(): any
    {
        return {
            'gridId': this.grid.id,
            'boundary': this.boundary.toJson()
        }
    }

    public static createFromJson(version: number, jsonData: any): Subgrid
    {
        // This only works if all the grids are formed and loaded before this is called
        // this should generally be ok as grids are Singletons so even if they haven't been moved into
        // the correct state yet the reference should be correct if we get it from the EditorGrid
        let subgrid = getSubgridById(jsonData.gridId)
        return new Subgrid(subgrid.grid, CellRectBoundary.createFromJson(version, jsonData.boundary))
    }
}