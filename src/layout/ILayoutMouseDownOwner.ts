import { CellRectBoundary } from "../CellRectBoundary";
import { GridCoordinate } from "../constants";
import { Grid } from "../grid/Grid";

export interface ILayoutMouseDownOwner {
    onLayoutMouseMove(grid: Grid, layoutArea: CellRectBoundary, gridCoordinate: GridCoordinate): void;

    onLayoutMouseUp(grid: Grid, layoutArea: CellRectBoundary, gridCoordinate: GridCoordinate): void;
}