"use strict"
import { IDrawable, ICloneable } from "../common";
import { CellLayout } from "../layout/CellLayout";
import { CellRectBoundary } from "../CellRectBoundary";
import { Grid } from "../grid/Grid";


export interface IUpdateGrid
{
    updateGrid(ro_priorGrid: Cell[][], ro_priorLayoutLookup: {[index: string]: LayoutBinding},
               grid: Cell[][], cellX: number, cellY: number,
               out_LayoutLookup: {[index: string]: LayoutBinding}): CellRectBoundary;
}

export class LayoutBinding {
    constructor(
        // TODO: what do I do about the existing CellArea...name is confusing compared to CellRectArea
        //       Change CellRectArea to CellRectBounds
        public layout: CellLayout,
        public bindingBoundary: CellRectBoundary,
        public cellArray: Cell[][])
    {
    }
}

export abstract class Cell implements IDrawable, ICloneable {

    abstract draw(ctxt: CanvasRenderingContext2D, cellX: number, cellY: number): {width: number, height: number};

    abstract clone(): any;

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