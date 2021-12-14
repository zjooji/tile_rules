"use strict"
import { IDrawable, ICloneable, BoxSize } from "../common";
import { CellArea } from "./areas/CellArea";
import { CellFlexContainer } from "./areas/CellFlexContainer";
import { Subgrid } from "./areas/SubGrid";


export interface IUpdateGrid
{
    updateGrid(ro_priorGrid: readonly Cell[][], ro_priorLayoutLookup: {[index: string]: AreaLayout},
               grid: Cell[][], cellX: number, cellY: number,
               out_LayoutLookup: {[index: string]: AreaLayout}): Subgrid;
}

export class AreaLayout {
    constructor(
        public cellArea: CellArea,
        public layoutSubgrid: Subgrid)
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