import { CellLayout } from "../layout/CellLayout";
import { CellRectBoundary } from "../CellRectBoundary";
import { CellFlexElement } from "./CellFlexTypes";
import { FuncCell } from "../cell/FuncCell";
import { Subgrid } from "../grid/Subgrid";
import { COLOR_GREY, GridCoordinate, GU, MAIN_GRID_HEIGHT, MAIN_GRID_WIDTH } from "../constants";
import { LayoutBinding } from "./LayoutBinding";
import { ILayoutMouseDownOwner } from "./ILayoutMouseDownOwner";
import { Grid } from "../grid/Grid";
import { MouseDownOwner } from "../MouseDownOwner";

export class SubgridContainer extends CellLayout implements CellFlexElement, ILayoutMouseDownOwner
{

    public subgrid: Subgrid;
    public visibleExtent: CellRectBoundary;
    private mouseDownOwner: MouseDownOwner|null = null;

    constructor(name: string, subgrid: Subgrid, visibleExtent: CellRectBoundary)
    {
        super(name)
        this.subgrid = subgrid;
        this.visibleExtent = visibleExtent;
    }

    getPotentialLayoutArea(grid: Grid, layoutArea: CellRectBoundary): CellRectBoundary {
        let gridDimensions = grid.gridDimensions();
        let potentialLayoutArea = new CellRectBoundary(layoutArea.gu_x, layoutArea.gu_y, layoutArea.gu_cellsWide, layoutArea.gu_cellsHigh);
        if (gridDimensions.gu_cellsWide - layoutArea.gu_x > layoutArea.gu_cellsWide)
        {
            potentialLayoutArea.gu_cellsWide = (gridDimensions.gu_cellsWide - layoutArea.gu_x) as GU;
        }
        if (gridDimensions.gu_cellsHigh - layoutArea.gu_y > layoutArea.gu_cellsHigh)
        {
            potentialLayoutArea.gu_cellsHigh = (gridDimensions.gu_cellsHigh - layoutArea.gu_y) as GU;
        }
        return potentialLayoutArea;
    }

    onLayoutMouseMove(grid: Grid, layoutArea: CellRectBoundary, gridCoordinate: GridCoordinate): void {
        if (this.mouseDownOwner !== null && gridCoordinate !== null)
        {
            let potentialLayoutArea = this.getPotentialLayoutArea(grid, layoutArea);
            let internalCoordinate = potentialLayoutArea.toInternalCoordinate(gridCoordinate);
            this.mouseDownOwner.onMouseMove(internalCoordinate)
        }
    }

    onLayoutMouseUp(grid: Grid, layoutArea: CellRectBoundary, gridCoordinate: GridCoordinate): void {
        if (this.mouseDownOwner !== null)
        {
            let potentialLayoutArea = this.getPotentialLayoutArea(grid, layoutArea);
            let internalCoordinate = potentialLayoutArea.toInternalCoordinate(gridCoordinate);
            this.mouseDownOwner.onMouseUp(internalCoordinate)
            this.mouseDownOwner = null;
        }
    }

    onLayoutMouseDown(grid: Grid, bindingBoundary: CellRectBoundary, downCoordinate: GridCoordinate): ILayoutMouseDownOwner|null
    {
        // No need to convert into potential coordinates here
        // As mousedown can't happen in a potential space while drag and mouse up can
        let internalCoordinate = bindingBoundary.toInternalCoordinate(downCoordinate);
        if (internalCoordinate === null)
        {
            return null;
        }
        this.mouseDownOwner = this.subgrid.grid.onMouseDown(internalCoordinate.gX, internalCoordinate.gY);
        if (this.mouseDownOwner === null)
        {
            return null;
        }
        return this;
    }

    updateGrid(ro_priorGrid: FuncCell[][], ro_priorLayoutLookup: { [index: string]: LayoutBinding; },
               grid: FuncCell[][], gu_cellX: GU, gu_cellY: GU,
               out_LayoutLookup: { [index: string]: LayoutBinding;}): CellRectBoundary {
        let maxGx = grid.length <= this.visibleExtent.gu_cellsWide + gu_cellX ? grid.length: this.visibleExtent.gu_cellsWide + gu_cellX;
        let maxGy = 0;
        if (maxGx > 0)
        {
            maxGy = grid[0].length <= this.visibleExtent.gu_cellsHigh + gu_cellY ? grid[0].length : this.visibleExtent.gu_cellsHigh + gu_cellY;
        }
        let minGx = this.visibleExtent.gu_x > 0 ? this.visibleExtent.gu_x : 0;
        let minGy = this.visibleExtent.gu_y > 0 ? this.visibleExtent.gu_y : 0;
        this.subgrid.grid.forEachInBox(this.subgrid.boundary, (sgX: number, sgY: number, cell: FuncCell) => {
            let gX = sgX + gu_cellX;
            let gY = sgY + gu_cellY;
            if (gX >= minGx && gX < maxGx && gY >= minGy && gY < maxGy)
            {
                grid[gX][gY] = cell;
            }
        })
        // Fill in any gaps left by the grid not being large enough to fill the main space
        for (let x = this.subgrid.boundary.gu_cellsWide; x < this.visibleExtent.gu_cellsWide; x++)
        {
            for (let y = 0; y < this.visibleExtent.gu_cellsHigh; y++)
            {
                grid[gu_cellX + x][gu_cellY + y] = FuncCell.forImageCell(COLOR_GREY, "outOfBounds");
            }
        }
        for (let y = this.subgrid.boundary.gu_cellsHigh; y < this.visibleExtent.gu_cellsHigh; y++)
        {
            for (let x = 0; x < this.visibleExtent.gu_cellsWide; x++)
            {
                grid[gu_cellX + x][gu_cellY + y] = FuncCell.forImageCell(COLOR_GREY, "outOfBounds");
            }
        }
        let layoutSubgrid = new CellRectBoundary(
            gu_cellX, gu_cellY,
            this.visibleExtent.gu_cellsWide,
            this.visibleExtent.gu_cellsHigh);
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
        return new SubgridContainer(name, Subgrid.createFromJson(version, jsonData.subgrid),
                                    new CellRectBoundary(0 as GU, 0 as GU, MAIN_GRID_WIDTH, MAIN_GRID_HEIGHT));
    }
}