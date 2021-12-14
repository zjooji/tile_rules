"use strict"
import {cellWidth, cellHeight, ICloneable, BoxSize} from '../common'
import { Subgrid } from './areas/SubGrid';
import {Cell, AreaLayout} from './Cell'

export class IconCell extends Cell implements ICloneable {
    constructor(public borderColour: string, public image: HTMLImageElement, public backgroundColor: string = "purple") {
        super();
    }

    clone() {
        return new IconCell(this.borderColour, this.image, this.backgroundColor);
    }

    public draw(ctxt: CanvasRenderingContext2D, cellX: number, cellY: number) {
        let pX = cellX * cellWidth;
        let pY = cellY * cellHeight;
        ctxt.fillStyle = this.backgroundColor;
        ctxt.fillRect(pX + 1, pY + 1, cellWidth - 2, cellHeight - 2);

        ctxt.lineCap = "butt";
        ctxt.lineJoin = "miter";
        ctxt.strokeStyle = this.borderColour;
        ctxt.strokeRect(pX, pY, cellWidth - 1, cellHeight - 1);
        // TODO: why are we adding 2 to x here for it to look right?
        ctxt.drawImage(this.image, pX + 1, pY + 1);
        return {width: 1, height: 1}
    };

    public contentEquals(anotherCell: any): boolean {
        // TODO: we should implement the pixel comparison instead?
        return this.image === anotherCell.image;
    }

}