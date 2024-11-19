import { FuncCell } from "../cell/FuncCell";
import { CellLayout } from "./CellLayout";
import { CellRectBoundary } from "../CellRectBoundary";
import { GU } from "../constants";
import { CellFlexElement } from "./CellFlexTypes";
import { IUpdateGrid } from "../grid/IUpdateGrid";
import { LayoutBinding } from "./LayoutBinding";

export class SingleCell extends CellLayout implements IUpdateGrid {

    constructor(public initialValue: FuncCell, name: string = undefined)
    {
        super(name);
    }

    updateGrid(ro_priorGrid: FuncCell[][], ro_priorLayoutLookup: {[index: string]: LayoutBinding},
        grid: FuncCell[][], gu_cellX: GU, gu_cellY: GU,
        out_LayoutLookup: {[index: string]: LayoutBinding}): CellRectBoundary
    {
        let priorLayout = ro_priorLayoutLookup[this.name];
        let newGridValue: FuncCell;
        if (priorLayout === undefined)
        {
            newGridValue = this.initialValue;
        }
        else
        {
            newGridValue = ro_priorGrid[priorLayout.bindingBoundary.gu_x][priorLayout.bindingBoundary.gu_y];
        }
        if (gu_cellX >= 0 && gu_cellX < grid.length && gu_cellY >= 0 && gu_cellY < grid[gu_cellX].length)
        {
            grid[gu_cellX][gu_cellY] = newGridValue;
        }
        //PERF: Would be interesting to test if it pays for itself to keep a list of all the possible cellAreas we might be able to reference them here
        //      rather than creating a new cellArea object for everytime a cell is updated
        let layoutSubgrid: CellRectBoundary;
        if (priorLayout !== undefined && priorLayout.bindingBoundary.gu_x === gu_cellX && priorLayout.bindingBoundary.gu_y === gu_cellY && priorLayout.bindingBoundary.gu_cellsWide === 1 && priorLayout.bindingBoundary.gu_cellsHigh === 1)
        {
            layoutSubgrid = priorLayout.bindingBoundary;
        }
        else
        {
            layoutSubgrid = new CellRectBoundary(gu_cellX, gu_cellY, 1 as GU, 1 as GU);
        }
        out_LayoutLookup[this.name] = new LayoutBinding(this, layoutSubgrid, grid);
        return layoutSubgrid;
    }

    forElementsDepthFirst(iteratorCallback: (element: CellFlexElement) => undefined|boolean): undefined|boolean {
        return iteratorCallback(this)
    }

    public toJson(): { name: string; className: string; state: any; }
    {
        return {
            name: this.name,
            className: "SingleCell",
            state: {
                initialValue: this.initialValue.toJson()
            }
        }
    }

    public static createFromJson(version: number, name: string, jsonData: any): CellFlexElement
    {
        return new SingleCell(FuncCell.fromJson(version, jsonData.initialValue), name)
    }
}