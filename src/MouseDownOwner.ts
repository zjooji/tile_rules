import { GridCoordinate } from "./constants";

export interface MouseDownOwner {
    onMouseMove(coordinate: GridCoordinate|null): void;
    onMouseUp(coordinate: GridCoordinate|null): void;
};