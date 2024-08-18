import { FuncCell } from "../cell/FuncCell";
import { GridCoordinate } from "../constants";
import { LayoutBinding } from "./LayoutBinding";

export interface IUpdateCell {
    updateCell(layout: LayoutBinding, coordinate: GridCoordinate, cell: FuncCell): void;
}