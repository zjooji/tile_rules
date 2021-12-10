"use strict"
import { IDrawable, ICloneable, BoxSize } from "../common";


export interface IUpdateGrid
{
    updateGrid(grid: Cell[][], cellX: number, cellY: number): BoxSize
}

export abstract class Cell implements IDrawable, IUpdateGrid, ICloneable {

    abstract draw(ctxt: CanvasRenderingContext2D, cellX: number, cellY: number): {width: number, height: number};

    abstract clone(): any;

    updateGrid(grid: Cell[][], cellX: number, cellY: number): BoxSize {
        grid[cellX][cellY] = this;
        return {width: 1, height: 1};
    }

    contentEquals(anotherCell: Cell): boolean {
        let untypedThis: any = this;
        let untypedOther: any = anotherCell;
        if (untypedOther['fillColour'] !== undefined && untypedThis['fillColour'] !== undefined) {
            return untypedOther['fillColour'] === untypedThis['fillColour'];
        }
        else {
            // TODO: Insert pixel comparison here?
            throw "Pixel cell comparison not implemented yet"
        }
    }
};