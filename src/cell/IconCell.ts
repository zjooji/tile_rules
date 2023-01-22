"use strict"
import {px_cellWidth, px_cellHeight} from '../common'
import { ICloneable } from '../utils/ICloneable';
import {Cell} from './Cell'

export class IconCell extends Cell implements ICloneable {

    image: HTMLImageElement;

    constructor(public borderColour: string, public imageId: string, public backgroundColour: string = "purple") {
        super();
        let element = document.querySelector('img#' + imageId)
        if (element === null || element === undefined)
        {
            throw "No img tag found for id " + imageId;
        }
        else if (element.tagName.toUpperCase() === 'IMG')
        {
            this.image = <HTMLImageElement>element;
        }
        else
        {
            throw "Unexpected IconCell imageId encountered img#" + imageId;
        }
    }

    clone() {
        return new IconCell(this.borderColour, this.imageId, this.backgroundColour);
    }

    public draw(ctxt: CanvasRenderingContext2D, cellX: number, cellY: number) {
        let pX = cellX * px_cellWidth;
        let pY = cellY * px_cellHeight;
        ctxt.fillStyle = this.backgroundColour;
        ctxt.fillRect(pX + 1, pY + 1, px_cellWidth - 2, px_cellHeight - 2);

        ctxt.lineCap = "butt";
        ctxt.lineJoin = "miter";
        ctxt.strokeStyle = this.borderColour;
        ctxt.strokeRect(pX, pY, px_cellWidth - 1, px_cellHeight - 1);
        // TODO: why are we adding 2 to x here for it to look right?
        ctxt.drawImage(this.image, pX + 1, pY + 1);
        return {width: 1, height: 1}
    };

    public contentEquals(anotherCell: any): boolean {
        // TODO: we should implement the pixel comparison instead?
        return this.imageId === anotherCell.imageId;
    }

    toJson(): {className: string, state: any} {
        return {
            className: "IconCell",
            state: {
                "borderColour": this.borderColour,
                "imageId": this.imageId,
                "backgroundColour": this.backgroundColour
            }
        };
    }

    static fromJson(version: number, input: any): Cell {
        let iconDetails = JSON.parse(input);
        if (! iconDetails.borderColour)
        {
            throw "IconCell.deserialize found missing borderColour"
        }
        if (! iconDetails.imageId)
        {
            throw "IconCell.deserialize found missing imageId"
        }
        if (! iconDetails.backgroundColour)
        {
            throw "IconCell.deserialize found missing backgroundColour"
        }
        return new IconCell(iconDetails.borderColour, iconDetails.imageId, iconDetails.backgroundColour);
    }

}