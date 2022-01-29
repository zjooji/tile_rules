"use strict"

import { GridMouseEvent } from "../common";
import { Cell, LayoutBinding, IUpdateGrid } from "../cell/Cell";
import { RectCell } from "../cell/RectCell";
import { CellLayout } from "./CellLayout";
import { CellRectBoundary } from "../CellRectBoundary";
import { Grid } from "../grid/Grid";

export type CellFlexElement = IUpdateGrid & CellLayout;

export enum CellFlexDirection
{
    Row = 0,
//    RowReverse = 1,
    Column = 2,
//    ColumnReverse = 3
}

export class CellFlexContainer extends CellLayout implements IUpdateGrid
{
    // TODO: change this to have a list of box sizes or something instead as it should be
    //       a collection of elements which know how to read their current values from the grid
    //       and know how to write them to the new grid. 
    protected elements: Array<CellFlexElement> =  [];
    public name: string;
    public defaultCell: Cell = new RectCell("white", "white")

    // properties for height and width

    constructor(
        public direction: CellFlexDirection = CellFlexDirection.Column,
        name: string | undefined = undefined
        )
    {
        super(name);
    }

    mouseup(gmEvent: GridMouseEvent) {};
    mousedown(gmEvent: GridMouseEvent) {};
    mousemove(gmEvent: GridMouseEvent) {};

    /*
    clone() {
        let newContainer = new CellFlexContainer(this.direction, this.name);
        for (let element of this.elements)
        {
            newContainer.addElement(element.clone());
        }
        return newContainer;
    }
    */

    public addElement(element: CellFlexElement): CellFlexContainer
    {
        this.elements.push(element);
        return this;
    }

    public forElementsDepthFirst(iteratorCallback: (element: CellFlexElement) => void )
    {
        for (let element of this.elements)
        {
            iteratorCallback(element);
            if (element instanceof CellFlexContainer)
            {
                (element as CellFlexContainer).forElementsDepthFirst(iteratorCallback);
            }
        }
    }

    updateGrid(ro_priorGrid: Cell[][], ro_priorLayoutLookup: {[index: string]: LayoutBinding},
               grid: Cell[][], cellX: number, cellY: number,
               out_LayoutLookup: {[index: string]: LayoutBinding}): CellRectBoundary
    {
        let updateX = cellX, updateY = cellY;
        let maxOrthoganalSize = 0
        let elementGrids: Array<CellRectBoundary> = new Array<CellRectBoundary>(this.elements.length);
        for (let i = 0; i < this.elements.length; i++)
        {
            let element = this.elements[i]
            let updateSize = element.updateGrid(ro_priorGrid, ro_priorLayoutLookup, grid, updateX, updateY, out_LayoutLookup);
            elementGrids[i] = updateSize;
            if (this.direction == CellFlexDirection.Column)
            {
                updateY = updateY + updateSize.cellsHigh;
                maxOrthoganalSize = updateSize.cellsWide > maxOrthoganalSize ? updateSize.cellsWide: maxOrthoganalSize;
            }
            else if (this.direction == CellFlexDirection.Row)
            {
                updateX = updateX + updateSize.cellsWide;
                maxOrthoganalSize = updateSize.cellsHigh > maxOrthoganalSize ? updateSize.cellsHigh: maxOrthoganalSize;
            }
            else
            {
                throw "direction not implemented " + this.direction;
            }
        }
        let width: number;
        let height: number;
        // Determine the maximum size in the orthoganal direction and make
        // sure that the container has been completely filled
        if (this.direction == CellFlexDirection.Row)
        {
            width = updateX - cellX
            height = maxOrthoganalSize;
            for (let elementGrid of elementGrids)
            {
                for (let x = elementGrid.x; x < elementGrid.x + elementGrid.cellsWide; x++)
                {
                    let maxY = cellY + maxOrthoganalSize;
                    for (let y = cellY + elementGrid.cellsHigh; y < maxY ; y++)
                    {
                        grid[x][y] = this.defaultCell.clone();
                    }
                }
            }
        }
        else if (this.direction == CellFlexDirection.Column)
        {
            width = maxOrthoganalSize;
            height = updateY - cellY;
            for (let elementGrid of elementGrids)
            {
                for (let y = elementGrid.y; y < elementGrid.y + elementGrid.cellsHigh; y++)
                {
                    let maxX = cellX + maxOrthoganalSize;
                    for (let x = cellX + elementGrid.cellsWide; x < maxX ; x++)
                    {
                        grid[x][y] = this.defaultCell.clone();
                    }
                }
            }
        }
        else
        {
            throw "direction not implemented " + this.direction;
        }
        // TODO: go through the elements and expand the contents of the inner areas
        //       so they fill the full available container space
        //       This isn't perfect but it does mostly
        //       anomalies from remaining after a grid is resized
        let layoutSubgrid: CellRectBoundary;
        if (out_LayoutLookup[this.name] !== undefined)
        {
            let layoutLookup = out_LayoutLookup[this.name]
            layoutLookup.layout = this;
            layoutSubgrid = layoutLookup.bindingBoundary;
            layoutSubgrid.x = cellX;
            layoutSubgrid.y = cellY;
            layoutSubgrid.cellsWide = width;
            layoutSubgrid.cellsHigh = height;
        }
        else
        {
            layoutSubgrid = new CellRectBoundary(cellX, cellY, width, height);
            out_LayoutLookup[this.name] = new LayoutBinding(
                this,
                layoutSubgrid,
                grid
            );
        }
        return layoutSubgrid;
    }

}