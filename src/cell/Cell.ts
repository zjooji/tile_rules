"use strict"

import { IDrawable } from "../engine/IDrawable";
import { ICloneable } from "../utils/ICloneable";


export abstract class Cell implements IDrawable, ICloneable {

    abstract draw(ctxt: CanvasRenderingContext2D, cellX: number, cellY: number): {width: number, height: number};

    abstract clone(): any;

    contentEquals(anotherCell: Cell): boolean {
        let untypedThis: any = this;
        let untypedOther: any = anotherCell;
        if (untypedOther['fillColour'] !== undefined && untypedThis['fillColour'] !== undefined) {
            return untypedOther['fillColour'] === untypedThis['fillColour'];
        }
        else if (untypedOther['fillColour'] !== undefined || untypedThis['fillColour'] !== undefined) {
            return false;
        }
        else {
            // TODO: Insert pixel comparison here?
            throw "Pixel cell comparison not implemented yet"
        }
    }

    public abstract toJson(): {className: string, state: any};
};