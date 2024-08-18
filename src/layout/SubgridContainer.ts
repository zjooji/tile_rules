import { CellLayout } from "../layout/CellLayout";
import { CellRectBoundary } from "../CellRectBoundary";
import { CellFlexElement } from "./CellFlexTypes";
import { FuncCell } from "../cell/FuncCell";
import { Subgrid } from "../grid/Subgrid";
import { GU } from "../constants";
import { LayoutBinding } from "./LayoutBinding";

export class SubgridContainer extends CellLayout implements CellFlexElement
{

    public subgrid: Subgrid;

    constructor(name: string, subgrid: Subgrid)
    {
        super(name)
        this.subgrid = subgrid;
    }

    updateGrid(ro_priorGrid: FuncCell[][], ro_priorLayoutLookup: { [index: string]: LayoutBinding; },
               grid: FuncCell[][], gu_cellX: GU, gu_cellY: GU,
               out_LayoutLookup: { [index: string]: LayoutBinding;}): CellRectBoundary {
        LayoutBinding
        this.subgrid.grid.forEachInBox(this.subgrid.boundary, (sgX: number, sgY: number, cell: FuncCell) => {
            let gX = sgX + gu_cellX;
            let gY = sgY + gu_cellY;
            grid[gX][gY] = cell;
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

    forElementsDepthFirst(iteratorCallback: (element: CellFlexElement) => undefined|boolean): undefined|boolean {
        return iteratorCallback(this)
    }

    public toJson(): { name: string; className: string; state: any; } {
        return {
            name: this.name,
            className: "SubgridContainer",
            state: {
                subgrid: this.subgrid.toJson()
            }
        }
    }

    public static createFromJson(version: number, name: string, jsonData: any): CellFlexElement
    {
        return new SubgridContainer(name, Subgrid.createFromJson(version, jsonData.subgrid))
    }
}