"use strict"
import {px_cellWidth, px_cellHeight, COLOR_GREY, IDrawable, ICloneable} from '../common';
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
        let pX = cellX * px_cellWidth;
        let pY = cellY * px_cellHeight;
        ctxt.fillRect(pX + 1, pY + 1, px_cellWidth - 2, px_cellHeight - 2);
        ctxt.lineCap = "butt";
        ctxt.lineJoin = "miter";
        ctxt.strokeStyle = this.borderColour;
        ctxt.strokeRect(pX, pY, px_cellWidth - 1, px_cellHeight - 1);
        return {width: 1, height: 1};
    };
}