import { GridCoordinate } from "../common";
import { Subgrid } from "../grid/Subgrid";

export type GridModifer = {
    applyPosition: GridCoordinate[],
    toApply: Subgrid
}
