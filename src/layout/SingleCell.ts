import { Cell, LayoutBinding, IUpdateGrid } from "../cell/Cell";
import { IconCell } from "../cell/IconCell";
import { RectCell } from "../cell/RectCell";
import { CellLayout } from "./CellLayout";
import { CellRectBoundary } from "../CellRectBoundary";
import { Grid } from "../grid/Grid";



export class SingleCell extends CellLayout implements IUpdateGrid {

    constructor(public initialValue: Cell, name: string = undefined)
    {
        super(name);
    }

    updateGrid(ro_priorGrid: Cell[][], ro_priorLayoutLookup: {[index: string]: LayoutBinding},
        grid: Cell[][], cellX: number, cellY: number,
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
            newGridValue = ro_priorGrid[priorLayout.bindingBoundary.x][priorLayout.bindingBoundary.y];
        }
        // Do the grid update based on the cell type
        let cell = grid[cellX][cellY]; 
        if (cell instanceof IconCell && newGridValue instanceof IconCell)
        {
            cell.borderColour = newGridValue.borderColour;
            cell.backgroundColor = newGridValue.backgroundColor;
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
            grid[cellX][cellY] = newGridValue.clone();
        }
        //PERF: Would be interesting to test if it pays for itself to keep a list of all the possible cellAreas we might be able to reference them here
        //      rather than creating a new cellArea object for everytime a cell is updated
        let layoutSubgrid: CellRectBoundary;
        if (priorLayout !== undefined && priorLayout.bindingBoundary.x === cellX && priorLayout.bindingBoundary.y === cellY && priorLayout.bindingBoundary.cellsWide === 1 && priorLayout.bindingBoundary.cellsHigh === 1)
        {
            layoutSubgrid = priorLayout.bindingBoundary;
        }
        else
        {
            layoutSubgrid = new CellRectBoundary(cellX, cellY, 1, 1);
        }
        out_LayoutLookup[this.name] = new LayoutBinding(this, layoutSubgrid, grid);
        return layoutSubgrid;
    }

}