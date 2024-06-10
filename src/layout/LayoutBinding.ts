import { FuncCell } from "../cell/FuncCell";
import { CellRectBoundary } from "../CellRectBoundary";
import { INamedLayout } from "./INamedLayout";

export class LayoutBinding {
    constructor(
        public layout: INamedLayout,
        public bindingBoundary: CellRectBoundary,
        public cellArray: FuncCell[][])
    {
    }

}