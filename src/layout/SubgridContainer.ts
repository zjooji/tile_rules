import { CellLayout } from "../layout/CellLayout";
import { Cell, LayoutBinding } from "../cell/Cell";
import { CellRectBoundary } from "../CellRectBoundary";
import { Subgrid } from "../grid/Subgrid";
import { CellFlexElement } from "./CellFlexContainer";
import { GU } from "../common";

export class SubgridContainer extends CellLayout implements CellFlexElement
{

    public subgrid: Subgrid;

    constructor(name: string, subgrid: Subgrid)
    {
        super(name)
        this.subgrid = subgrid;
    }

    updateGrid(ro_priorGrid: Cell[][], ro_priorLayoutLookup: { [index: string]: LayoutBinding; },
               grid: Cell[][], gu_cellX: GU, gu_cellY: GU,
               out_LayoutLookup: { [index: string]: LayoutBinding;}): CellRectBoundary {
        LayoutBinding
        this.subgrid.grid.forEachInBox(this.subgrid.boundary, (sgX: number, sgY: number, cell: Cell) => {
            let gX = sgX + gu_cellX;
            let gY = sgY + gu_cellY;
            grid[gX][gY] = cell.clone();
        })
        let layoutSubgrid = new CellRectBoundary(
            gu_cellX, gu_cellY,
            this.subgrid.boundary.gu_cellsWide,
            this.subgrid.boundary.gu_cellsHigh);
        out_LayoutLookup[this.name] = new LayoutBinding(
            this,
            layoutSubgrid,
            grid
        );
        return layoutSubgrid;
    }

    forElementsDepthFirst(iteratorCallback: (element: CellFlexElement) => void): void {
        iteratorCallback(this)
    }
}