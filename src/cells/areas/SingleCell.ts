import { cellHeight } from "../../common";
import { Cell, AreaLayout, IUpdateGrid } from "../Cell";
import { IconCell } from "../IconCell";
import { RectCell } from "../RectCell";
import { CellArea } from "./CellArea";
import { Subgrid } from "./SubGrid";



export class SingleCell extends CellArea implements IUpdateGrid {

    constructor(public initialValue: Cell, name: string = undefined)
    {
        super(name);
    }

    updateGrid(ro_priorGrid: readonly Cell[][], ro_priorLayoutLookup: {[index: string]: AreaLayout},
        grid: Cell[][], cellX: number, cellY: number,
        out_LayoutLookup: {[index: string]: AreaLayout}): Subgrid
    {
        let priorLayout = ro_priorLayoutLookup[this.name];
        let newGridValue: Cell;
        if (priorLayout === undefined)
        {
            newGridValue = this.initialValue;
        }
        else
        {
            newGridValue = ro_priorGrid[priorLayout.layoutSubgrid.x][priorLayout.layoutSubgrid.y];
        }
        // Do the grid update based on the cell type
        let cell = grid[cellX][cellY] 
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
        //PERF: Would be interesting to test if it pays for itself to keep a list of all the possible subgrids we might be able to reference them here
        //      rather than creating a new subgrid object for everytime a cell is updated
        let layoutSubgrid: Subgrid;
        if (priorLayout !== undefined && priorLayout.layoutSubgrid.x === cellX && priorLayout.layoutSubgrid.y === cellY && priorLayout.layoutSubgrid.cellsWide === 1 && priorLayout.layoutSubgrid.cellsHigh === 1)
        {
            layoutSubgrid = priorLayout.layoutSubgrid;
        }
        else
        {
            layoutSubgrid = new Subgrid(cellX, cellY, 1, 1);
        }
        out_LayoutLookup[this.name] = new AreaLayout(this, layoutSubgrid);
        return layoutSubgrid;
    }

}