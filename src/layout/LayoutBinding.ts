import { Cell } from "../cell/Cell";
import { CellRectBoundary } from "../CellRectBoundary";
import { CellLayout } from "./CellLayout";

export class LayoutBinding {
    constructor(
        public layout: CellLayout,
        public bindingBoundary: CellRectBoundary,
        public cellArray: Cell[][])
    {
    }

}