"use strict"

import { BoxSize, GridMouseEvent, ICloneable, ISubgridMouseEventHandler } from "../../common";
import { Cell, IUpdateGrid } from "../Cell";
import { Subgrid } from "./SubGrid";

type CellFlexElement = ICloneable & IUpdateGrid;

export enum CellFlexDirection
{
    Row = 0,
//    RowReverse = 1,
    Column = 2,
//    ColumnReverse = 3
}


export class CellFlexContainer implements ICloneable, IUpdateGrid, ISubgridMouseEventHandler
{
    private elements: Array<CellFlexElement> =  [];

    // properties for height and width

    constructor(
        public direction: CellFlexDirection = CellFlexDirection.Row,
        public subgridListener: (subgrid: Subgrid) => void | undefined = undefined
        )
    {
    }

    mouseup(gmEvent: GridMouseEvent) {};
    mousedown(gmEvent: GridMouseEvent) {};
    mousemove(gmEvent: GridMouseEvent) {};

    clone() {
        let newContainer = new CellFlexContainer(this.direction, this.subgridListener);
        for (let element of this.elements)
        {
            newContainer.addElement(element.clone());
        }
        return newContainer;
    }

    public addElement(element: CellFlexElement): CellFlexContainer
    {
        this.elements.push(element);
        return this;
    }

    updateGrid(grid: Cell[][], cellX: number, cellY: number): BoxSize
    {
        let updateX = cellX, updateY = cellY;
        let maxOrthoganalSize = 0
        for (let element of this.elements)
        {
            let updateSize = element.updateGrid(grid, updateX, updateY)
            if (this.direction == CellFlexDirection.Row)
            {
                updateY = updateY + updateSize.height;
                maxOrthoganalSize = updateSize.width > maxOrthoganalSize ? updateSize.width: maxOrthoganalSize;
            }
            else if (this.direction == CellFlexDirection.Column)
            {
                updateX = updateX + updateSize.width;
                maxOrthoganalSize = updateSize.height > maxOrthoganalSize ? updateSize.height: maxOrthoganalSize;
            }
            else
            {
                throw "direction not implemented " + this.direction;
            }
        }
        let boxSize: BoxSize;
        if (this.direction == CellFlexDirection.Column)
        {
            boxSize =  {width: updateX - cellX, height: maxOrthoganalSize};
        }
        else if (this.direction == CellFlexDirection.Row)
        {
            boxSize = {width: maxOrthoganalSize, height: updateY - cellY};
        }
        else
        {
            throw "direction not implemented " + this.direction;
        }
        if (this.subgridListener)
        {
            this.subgridListener(new Subgrid(cellX, cellY, boxSize.width, boxSize.height))
        }
        return boxSize;
    }

}