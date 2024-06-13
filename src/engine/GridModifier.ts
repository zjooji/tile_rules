import { GridCoordinate } from "../constants";
import { Subgrid } from "../grid/Subgrid";

export type GridModifer = {
    applyPosition: GridCoordinate[],
    toApply: Subgrid
}
