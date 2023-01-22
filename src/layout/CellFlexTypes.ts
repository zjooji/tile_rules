import { IUpdateGrid } from "../grid/IUpdateGrid";
import { CellLayout } from "./CellLayout";

export interface IFlexElementSearchable
{
    forElementsDepthFirst(iteratorCallback: (element: CellFlexElement) => void ): void;
}

export type CellFlexElement = IUpdateGrid & CellLayout & IFlexElementSearchable;

export enum CellFlexDirection
{
    Row = 0,
//    RowReverse = 1,
    Column = 2,
//    ColumnReverse = 3
}