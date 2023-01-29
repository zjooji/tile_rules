import { Cell } from "../cell/Cell";
import { IconCell } from "../cell/IconCell";
import { RectCell } from "../cell/RectCell";
import { CellLayout } from "./CellLayout";
import { CellRectBoundary } from "../CellRectBoundary";
import { Grid } from "../grid/Grid";
import { GU } from "../common";
import { CellFlexElement } from "./CellFlexTypes";
import { IUpdateGrid } from "../grid/IUpdateGrid";
import { LayoutBinding } from "./LayoutBinding";
import { register } from "./layout_registry";
import { newCellFromJson } from "../cell/serialization";



export class SingleCell extends CellLayout implements IUpdateGrid {

    constructor(public initialValue: Cell, name: string = undefined)
    {
        super(name);
    }

    updateGrid(ro_priorGrid: Cell[][], ro_priorLayoutLookup: {[index: string]: LayoutBinding},
        grid: Cell[][], gu_cellX: GU, gu_cellY: GU,
        out_LayoutLookup: {[index: string]: LayoutBinding}): CellRectBoundary
    {
        let priorLayout = ro_priorLayoutLookup[this.name];
        let newGridValue: Cell;
        if (priorLayout === undefined)
        {
            newGridValue = this.initialValue;
        }
        else
        {
            newGridValue = ro_priorGrid[priorLayout.bindingBoundary.gu_x][priorLayout.bindingBoundary.gu_y];
        }
        // Do the grid update based on the cell type
        let cell = grid[gu_cellX][gu_cellY];
        if (cell instanceof IconCell && newGridValue instanceof IconCell)
        {
            cell.borderColour = newGridValue.borderColour;
            cell.backgroundColour = newGridValue.backgroundColour;
            cell.imageId = newGridValue.imageId;
            cell.image = newGridValue.image;
        }
        else if (cell instanceof RectCell && newGridValue instanceof RectCell)
        {
            cell.borderColour = newGridValue.borderColour;
            cell.fillColour = newGridValue.fillColour;
        }
        else
        {
            grid[gu_cellX][gu_cellY] = newGridValue.clone();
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

    forElementsDepthFirst(iteratorCallback: (element: CellFlexElement) => void): void {
        iteratorCallback(this)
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
        return new SingleCell(newCellFromJson(version, jsonData.initialValue), name)
    }
}