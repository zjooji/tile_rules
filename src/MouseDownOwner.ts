import { GridCoordinate } from "./constants";

export interface MouseDownOwner {
    onMouseMove(coordinate: GridCoordinate): void;
    onMouseUp(coordinate: GridCoordinate): void;
};