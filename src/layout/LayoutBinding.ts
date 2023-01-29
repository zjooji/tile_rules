import { Cell } from "../cell/Cell";
import { CellRectBoundary } from "../CellRectBoundary";
import { CellLayout } from "./CellLayout";
import { INamedLayout } from "./INamedLayout";

export class LayoutBinding {
    constructor(
        public layout: INamedLayout,
        public bindingBoundary: CellRectBoundary,
        public cellArray: Cell[][])
    {
    }

}