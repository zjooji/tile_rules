"use strict"
import {cellWidth, cellHeight, COLOR_GREY, IDrawable, ICloneable, BoxSize} from '../common';
import {Cell} from './Cell'

export class RectCell extends Cell implements IDrawable, ICloneable {
    constructor(public borderColour: string = COLOR_GREY,
                public fillColour: string = "white") {
        super();
    }
    
    clone() {
        return new RectCell(this.borderColour, this.fillColour);
    }

    public draw(ctxt: CanvasRenderingContext2D, cellX: number, cellY: number) {
        ctxt.fillStyle = this.fillColour;
        let pX = cellX * cellWidth;
        let pY = cellY * cellHeight;
        ctxt.fillRect(pX + 1, pY + 1, cellWidth - 2, cellHeight - 2);
        ctxt.lineCap = "butt";
        ctxt.lineJoin = "miter";
        ctxt.strokeStyle = this.borderColour;
        ctxt.strokeRect(pX, pY, cellWidth - 1, cellHeight - 1);
        return {width: 1, height: 1};
    };
}