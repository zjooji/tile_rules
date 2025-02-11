import { px_cellWidth, px_cellHeight, COLOR_GREY, PX, DEFAULT_SERIALIZATION_VERSION } from '../constants'
import { IDrawable } from "../engine/IDrawable";
import { IJsonSerializable } from "../engine/IJsonSerializable";

type drawFunction = (ctxt: CanvasRenderingContext2D, pX: PX, pY: PX) => void

let borderFuncLookup: {[borderColour: string]: drawFunction} = {};
let fillFuncLookup: {[fillColour: string]: drawFunction} = {};
let imageFuncLookup: {[imageId: string]: {[backgroundColour: string]: {[metaImageId: string]: drawFunction}}} = {};
let funcCellLookup: WeakMap<drawFunction,WeakMap<drawFunction, FuncCell>> = new WeakMap();
let funcNameLookup: WeakMap<drawFunction, {funcType: "fill", fillColour: string} |
                                          {funcType: "border", borderColour: string} |
                                          {funcType: "image", imageId: string, backgroundColour: string, metaImageId: string}> = new WeakMap();

const SINGLE_CELL_RETURN = {width: 1, height: 1}

let domCanvas: HTMLCanvasElement = document.querySelector('#glCanvas');
function standardiseColour(colourName: string){
    var ctx = domCanvas.getContext('2d');
    ctx.fillStyle = colourName;
    // This will apparently convert text names to hex codes for better
    // consistency which is nice
    return ctx.fillStyle;
}

export class FuncCell implements IDrawable, IJsonSerializable
{
    private constructor(private drawBorderFunc: drawFunction,
                        private drawBodyFunc: drawFunction,
                        private stateJson: any)
    {
    }

    draw(ctxt: CanvasRenderingContext2D, cellX: number, cellY: number): { width: number; height: number; } {
        let pX: PX = (cellX * px_cellWidth) as PX;
        let pY: PX = (cellY * px_cellHeight) as PX;
        this.drawBodyFunc(ctxt, pX, pY);
        this.drawBorderFunc(ctxt, pX, pY);
        return SINGLE_CELL_RETURN;
    }

    public borderColourMatches(borderColour: string)
    {
        let comparedBorderFunc = FuncCell.createOrGetDrawBorderFunc(borderColour)
        return comparedBorderFunc == this.drawBorderFunc;
    }

    public isImage()
    {
        let funcName = funcNameLookup.get(this.drawBodyFunc);
        if (funcName === undefined)
        {
            console.error('funcName not found in FuncCell, attempting to continue');
        }
        return funcName !== undefined && funcName.funcType === 'image';
    }

    public getImageId(): string|undefined
    {
        return this.stateJson.imageId;
    }

    public static forFilledCell(borderColour: string = COLOR_GREY, fillColour: string = "white"): FuncCell
    {
        let drawBorderFunc = this.createOrGetDrawBorderFunc(borderColour);
        let drawFillFunc: drawFunction|undefined = fillFuncLookup[fillColour];
        if (drawFillFunc === undefined)
        {
            let standardisedFillColour = standardiseColour(fillColour);
            drawFillFunc = fillFuncLookup[standardisedFillColour];
            if (drawFillFunc === undefined)
            {
                drawFillFunc = (ctxt: CanvasRenderingContext2D, pX: PX, pY: PX) => {
                    ctxt.fillStyle = fillColour;
                    ctxt.fillRect(pX + 1, pY + 1, px_cellWidth - 2, px_cellHeight - 2);
                }
                fillFuncLookup[standardisedFillColour] = drawFillFunc
                funcNameLookup.set(drawFillFunc, {'funcType': 'fill', 'fillColour': standardisedFillColour})
            }
            fillFuncLookup[fillColour] = drawFillFunc;
        }
        let existingCell = this.getFuncCell(drawBorderFunc, drawFillFunc)
        if (existingCell !== undefined)
        {
            return existingCell;
        }
        return FuncCell.createFuncCell(drawBorderFunc, drawFillFunc, {'borderColour': borderColour, 'fillColour': fillColour});
    }

    public static forImageCell(borderColour: string, imageId: string, backgroundColour: string = "purple", metaImageId: string = ""): FuncCell
    {
        let drawBorderFunc = FuncCell.createOrGetDrawBorderFunc(borderColour)
        // The lookup is imageId->backgroundColour->metaImageID
        let backgroundColourLookup = imageFuncLookup[imageId]
        let metaImageIdLookup: {[metaImageId: string]: drawFunction} = {};
        if (! metaImageId)
        {
            // Standardise the value for when the metaImageId has not been set
            // so the lookup is always the same
            metaImageId = "";
        }
        if (backgroundColourLookup !== undefined)
        {
            if (backgroundColourLookup[backgroundColour] === undefined)
            {
                let standardisedColour = standardiseColour(backgroundColour)
                if (backgroundColourLookup[standardisedColour] !== undefined)
                {
                    metaImageIdLookup = backgroundColourLookup[standardisedColour];
                }
                backgroundColourLookup[backgroundColour] = metaImageIdLookup;
            }
            else
            {
                metaImageIdLookup = backgroundColourLookup[backgroundColour];
            }
        }
        else
        {
            imageFuncLookup[imageId] = {}
            imageFuncLookup[imageId][backgroundColour] = metaImageIdLookup;
        }
        // If we have an existing FuncCell just return it
        if (metaImageIdLookup !== undefined && metaImageIdLookup[metaImageId] !== undefined)
        {
            let drawImageFunc = metaImageIdLookup[metaImageId]
            let funcCell = FuncCell.getFuncCell(drawBorderFunc, drawImageFunc);
            if (funcCell === undefined)
            {
                return FuncCell.createFuncCell(drawBorderFunc, drawImageFunc, {
                    'borderColour': borderColour,
                    'imageId': imageId,
                    'backgroundColour': backgroundColour,
                    'metaImageId': metaImageId,
                });
            }
            return funcCell;
        }
        let image = FuncCell.getImageElement(imageId);
        let drawImageFunc: ((ctxt: CanvasRenderingContext2D, pX: PX, pY: PX) => void);
        if (metaImageId)
        {
            let metaImage = FuncCell.getImageElement(metaImageId);
            drawImageFunc = (ctxt: CanvasRenderingContext2D, pX: PX, pY: PX) => {
                ctxt.fillStyle = backgroundColour;
                ctxt.fillRect(pX + 1, pY + 1, px_cellWidth - 2, px_cellHeight - 2);
                ctxt.drawImage(image, pX + 1, pY + 1);
                ctxt.drawImage(metaImage, pX + 1, pY + 1);
            }
        }
        else
        {
            drawImageFunc = (ctxt: CanvasRenderingContext2D, pX: PX, pY: PX) => {
                ctxt.fillStyle = backgroundColour;
                ctxt.fillRect(pX + 1, pY + 1, px_cellWidth - 2, px_cellHeight - 2);
                ctxt.drawImage(image, pX + 1, pY + 1);
            }
        }
        imageFuncLookup[imageId][backgroundColour][metaImageId] = drawImageFunc
        funcNameLookup.set(
            drawImageFunc,
            {'funcType': 'image', 'imageId': imageId, 'backgroundColour': backgroundColour, 'metaImageId': metaImageId});
        return FuncCell.createFuncCell(drawBorderFunc, drawImageFunc, {
            'borderColour': borderColour,
            'imageId': imageId,
            'backgroundColour': backgroundColour,
            'metaImageId': metaImageId
        });
    }

    public static getImageElement(imageId: string): HTMLImageElement
    {
        let element = document.querySelector('img#' + imageId)
        if (element === null || element === undefined)
        {
            throw "No img tag found for id " + imageId;
        }
        else if (element.tagName.toUpperCase() !== 'IMG')
        {
            throw `Unexpected element ${element.tagName} encountered for img#` + imageId;
        }
        return <HTMLImageElement>element;
    }

    public withUpdatedBorderColour(borderColour: string): FuncCell
    {
        let copiedState = JSON.parse(JSON.stringify(this.stateJson));
        copiedState.borderColour = standardiseColour(borderColour);
        return FuncCell.fromJson(DEFAULT_SERIALIZATION_VERSION, copiedState);
    }

    private static getFuncCell(drawBorderFunc: drawFunction, drawBodyFunc: drawFunction): FuncCell|undefined
    {
        // There aren't really many border options used at the moment
        // so looking up border first makes sense
        let drawBodyMap = funcCellLookup.get(drawBorderFunc)
        if (drawBodyMap !== undefined)
        {
            return drawBodyMap.get(drawBodyFunc);
        }
        return undefined;
    }

    private static createFuncCell(drawBorderFunc: drawFunction, drawBodyFunc: drawFunction,
                                  stateJson: any) : FuncCell
    {
        let drawBodyMap = funcCellLookup.get(drawBorderFunc)
        if (drawBodyMap !== undefined)
        {
            let existingFuncCell = drawBodyMap.get(drawBodyFunc)
            if (existingFuncCell !== undefined)
            {
                throw "createFuncCell called but FuncCell already exists";
            }
        }
        let funcCell = new FuncCell(drawBorderFunc, drawBodyFunc, stateJson);
        if (drawBodyMap === undefined)
        {
            funcCellLookup.set(drawBorderFunc, new WeakMap())
        }
        funcCellLookup.get(drawBorderFunc).set(drawBodyFunc, funcCell);
        return funcCell;
    }

    private static createOrGetDrawBorderFunc(borderColour: string): drawFunction
    {
        let borderFunc: drawFunction|undefined = borderFuncLookup[borderColour];
        if (borderFunc === undefined)
        {
            let standardisedBorderColour = standardiseColour(borderColour);
            borderFunc = borderFuncLookup[standardisedBorderColour];
            if (borderFunc === undefined)
            {
                borderFunc = (ctxt: CanvasRenderingContext2D, pX: PX, pY: PX) => {
                    ctxt.lineCap = "butt";
                    ctxt.lineJoin = "miter";
                    ctxt.strokeStyle = borderColour;
                    ctxt.strokeRect(pX, pY, px_cellWidth - 1, px_cellHeight - 1);
                }
                borderFuncLookup[borderColour] = borderFunc;
            }
            borderFuncLookup[standardisedBorderColour] = borderFunc
            funcNameLookup.set(borderFunc, {'funcType': 'border', 'borderColour': borderColour})
        }
        return borderFunc
    }

    contentEquals(anotherCell: FuncCell): boolean {
        return (
            anotherCell !== undefined && anotherCell !== null &&
            this.drawBodyFunc === anotherCell.drawBodyFunc);
    }

    toJson(): { className: string; state: any; } {
        return {
            className: "FuncCell",
            state: structuredClone(this.stateJson)
        };
    }

    static fromJson(version: number, state: any)
    {
        if (state.borderColour && state.fillColour)
        {
            return FuncCell.forFilledCell(state.borderColour, state.fillColour);
        }
        if (state.borderColour && state.imageId && state.backgroundColour)
        {
            return FuncCell.forImageCell(state.borderColour, state.imageId, state.backgroundColour, state.metaImageId);
        }
        throw `FuncCell.fromJson failed load from ${JSON.stringify(state)}`;
    }
}