import { GridCoordinate } from "../common";
import { Subgrid } from "../grid/Subgrid";
import { MatchResult } from "./MatchResult";

export type GridModifer = {
    applyPosition: GridCoordinate[],
    toApply: Subgrid
}
