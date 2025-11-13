"use strict"

import { GridMouseEvent } from "../common";
import { GU } from "../constants"
import { CellFlexDirection, CellFlexElement, IFlexElementSearchable } from "./CellFlexTypes";
import { CellLayout } from "./CellLayout";
import { CellRectBoundary } from "../CellRectBoundary";
import { FuncCell } from "../cell/FuncCell";
import { newCellLayoutFromJson } from "../layout/serialization";
import { IUpdateGrid } from "../grid/IUpdateGrid";
import { LayoutBinding } from "./LayoutBinding";

export class CellFlexContainer extends CellLayout implements IUpdateGrid, IFlexElementSearchable
{
    // TODO: change this to have a list of box sizes or something instead as it should be
    //       a collection of elements which know how to read their current values from the grid
    //       and know how to write them to the new grid.
    private elements: Array<CellFlexElement> =  [];
    public name: string;
    private defaultCell: FuncCell = FuncCell.forFilledCell("white", "white")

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
            newContainer.addElement(element);
        }
        return newContainer;
    }
    */

    public addElement(element: CellFlexElement): CellFlexContainer
    {
        this.elements.push(element);
        return this;
    }

    public insertElement(index: number, element: CellFlexElement)
    {
        this.elements.splice(index, 0, element)
    }

    public removeElement(elementName: string): boolean
    {
        let foundIndex: number = -1;
        for (let i = 0; i < this.elements.length; i++)
        {
            if (this.elements[i].name === elementName)
            {
                foundIndex = i;
                break;
            }
        }
        if (foundIndex < 0)
        {
            return false;
        }
        let newElements = Array<CellFlexElement>(this.elements.length - 1);
        for (let i = 0; i < newElements.length; i++)
        {
            let elementOffset = i < foundIndex ? 0 : 1;
            newElements[i] = this.elements[i + elementOffset];
        }
        this.elements = newElements;
        return true;
    }

    public removeAll()
    {
        this.elements.length = 0;
    }


    public forElementsDepthFirst(iteratorCallback: (element: CellFlexElement) => undefined|boolean ): undefined|boolean
    {
        let continueLoop = true;
        for (let element of this.elements)
        {
            continueLoop = element.forElementsDepthFirst(iteratorCallback);
            if (continueLoop === false)
            {
                return false;
            }
        }
        return iteratorCallback(this);
    }

    public toJson(): { name: string; className: string; state: any; } {
        let elementsArray = Array<any>(this.elements.length);
        for (let i in this.elements)
        {
            elementsArray[i] = this.elements[i].toJson()
        }
        return {
            name: this.name,
            className: "CellFlexContainer",
            state: {
                elements: elementsArray,
                direction: this.direction
            }
        }
    }

    public static createFromJson(version: number, name: string, jsonData: any): CellFlexElement
    {
        if (jsonData.direction !== CellFlexDirection.Column && jsonData.direction !== CellFlexDirection.Row)
        {
            throw "Unexpected direction found in CellFlexContainer.createFromJson" + jsonData.direction
        }
        let newLayout = new CellFlexContainer(jsonData.direction, name);
        for (let element of jsonData.elements)
        {
            newLayout.addElement(newCellLayoutFromJson(version, element))
        }
        return newLayout;
    }

    updateGrid(ro_priorGrid: FuncCell[][], ro_priorLayoutLookup: {[index: string]: LayoutBinding},
               grid: FuncCell[][], gu_cellX: GU, gu_cellY: GU,
               out_LayoutLookup: {[index: string]: LayoutBinding}): CellRectBoundary
    {
        let gu_updateX = gu_cellX, gu_updateY = gu_cellY;
        let gu_maxOrthoganalSize: GU = 0 as GU
        let elementGrids: Array<CellRectBoundary> = new Array<CellRectBoundary>(this.elements.length);
        for (let i = 0; i < this.elements.length; i++)
        {
            let element = this.elements[i]
            let updateSize = element.updateGrid(ro_priorGrid, ro_priorLayoutLookup, grid, gu_updateX, gu_updateY, out_LayoutLookup);
            elementGrids[i] = updateSize;
            if (this.direction == CellFlexDirection.Column)
            {
                gu_updateY = (gu_updateY + updateSize.gu_cellsHigh) as GU;
                gu_maxOrthoganalSize = updateSize.gu_cellsWide > gu_maxOrthoganalSize ? updateSize.gu_cellsWide: gu_maxOrthoganalSize;
            }
            else if (this.direction == CellFlexDirection.Row)
            {
                gu_updateX = (gu_updateX + updateSize.gu_cellsWide) as GU;
                gu_maxOrthoganalSize = updateSize.gu_cellsHigh > gu_maxOrthoganalSize ? updateSize.gu_cellsHigh: gu_maxOrthoganalSize;
            }
            else
            {
                throw "direction not implemented " + this.direction;
            }
        }
        let gu_width: GU;
        let gu_height: GU;
        // Determine the maximum size in the orthoganal direction and make
        // sure that the container has been completely filled
        if (this.direction == CellFlexDirection.Row)
        {
            gu_width = (gu_updateX - gu_cellX) as GU
            gu_height = gu_maxOrthoganalSize;
            for (let elementGrid of elementGrids)
            {
                for (let x = elementGrid.gu_x; x < elementGrid.gu_x + elementGrid.gu_cellsWide && x >= 0 && x < grid.length; x++)
                {
                    let maxY = gu_cellY + gu_maxOrthoganalSize;
                    for (let y = gu_cellY + elementGrid.gu_cellsHigh; y < maxY && y >= 0 && y < grid[x].length; y++)
                    {
                        grid[x][y] = this.defaultCell;
                    }
                }
            }
        }
        else if (this.direction == CellFlexDirection.Column)
        {
            gu_width = gu_maxOrthoganalSize;
            gu_height = (gu_updateY - gu_cellY) as GU;
            for (let elementGrid of elementGrids)
            {
                for (let y = elementGrid.gu_y; y < elementGrid.gu_y + elementGrid.gu_cellsHigh; y++)
                {
                    let maxX = gu_cellX + gu_maxOrthoganalSize;
                    for (let x = gu_cellX + elementGrid.gu_cellsWide; x < maxX && x > 0 && x < grid.length; x++)
                    {
                        if (y >= 0 && y < grid[x].length)
                        {
                            grid[x][y] = this.defaultCell;
                        }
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
            layoutSubgrid.gu_x = gu_cellX;
            layoutSubgrid.gu_y = gu_cellY;
            layoutSubgrid.gu_cellsWide = gu_width;
            layoutSubgrid.gu_cellsHigh = gu_height;
        }
        else
        {
            layoutSubgrid = new CellRectBoundary(gu_cellX, gu_cellY, gu_width, gu_height);
            out_LayoutLookup[this.name] = new LayoutBinding(
                this,
                layoutSubgrid,
                grid
            );
        }
        return layoutSubgrid;
    }

}