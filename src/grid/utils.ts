import { FuncCell } from "../cell/FuncCell";
import { CellRectBoundary } from "../CellRectBoundary";
import { GridCoordinate, GU } from "../common";
import { MatchResult } from "../engine/MatchResult";
import { Grid } from "./Grid";
import { getSubgridById } from "./grid_provider";


export interface MatchIterator
{
    next(): {value: MatchResult|undefined, done: boolean}
    expectedMatches(): number
    // This is a shortcut useful for things like binary grids where you
    // always match or dont match at all this can be used to tell the matching
    // algorithm to not bother anding the result because you know it won't exclude
    // any results
    matchesAllCells?: boolean;
}

export type GridCell = GridCoordinate & {cell: FuncCell};

export function priorTo(a: GridCoordinate, b: GridCoordinate)
{
    // Returns boolean indicating if a is prior to b in processsing order or not
    return a.gX < b.gX || (a.gX === b.gX && a.gY < b.gY)
}

export function horizontalGridCellIterator(grid: Grid, boundingBox: CellRectBoundary=undefined): Iterator<GridCell, undefined>
{
    let gu_x = boundingBox ? boundingBox.gu_x : 0 as GU,
        gu_y = boundingBox ? boundingBox.gu_y : 0 as GU,
        cellsWide = boundingBox ? boundingBox.gu_cellsWide : this.gu_width,
        cellsHigh = boundingBox ? boundingBox.gu_cellsHigh : this.gu_height;
    let iterator = {
        gu_x: gu_x,
        gu_y: gu_y,
        next: function(): {value: undefined, done: true} | {value: GridCell, done: false}
        {
            if (iterator.gu_y >= cellsHigh)
            {
                return {
                    value: undefined,
                    done: true
                }
            }
            iterator.gu_x = (iterator.gu_x + 1) % cellsWide as GU
            if (iterator.gu_x === 0)
            {
                iterator.gu_y = (iterator.gu_y + 1) as GU
            }
            return {
                value: {
                    gX: iterator.gu_x,
                    gY: iterator.gu_y,
                    cell: grid.cellAt(iterator.gu_x, iterator.gu_y),
                },
                done: false
            };
        }
    }
    return iterator;
}


export function verticalGridCellIterator(grid: Grid, boundingBox: CellRectBoundary=undefined): Iterator<GridCell, undefined>
{
    let gu_x = boundingBox ? boundingBox.gu_x : 0 as GU,
        gu_y = boundingBox ? boundingBox.gu_y : 0 as GU,
        cellsWide = boundingBox ? boundingBox.gu_cellsWide : this.gu_width,
        cellsHigh = boundingBox ? boundingBox.gu_cellsHigh : this.gu_height;
    let iterator = {
        gu_x: gu_x,
        gu_y: gu_y,
        next: function(): {value: undefined, done: true} | {value: GridCell, done: false}
        {
            if (iterator.gu_x >= cellsWide)
            {
                return {
                    value: undefined,
                    done: true
                }
            }
            let currentMatch: {value: GridCell, done: false} = {
                value: {
                    gX: iterator.gu_x,
                    gY: iterator.gu_y,
                    cell: grid.cellAt(iterator.gu_x, iterator.gu_y),
                },
                done: false
            };
            iterator.gu_y = (iterator.gu_y + 1) % cellsHigh as GU;
            if (iterator.gu_y === 0)
            {
                iterator.gu_x = (iterator.gu_x + 1) as GU
            }
            return currentMatch;
        }
    }
    return iterator;
}



// A hacky little function for treating lists like an iterator generator
export function matchResultArrayIterator(matchResults: MatchResult[]): () => MatchIterator
{
    return () => {
        let matchIterator = {
            i: 0,
            next: function(): ({value: undefined, done: true} | {value: MatchResult, done: false})
            {
                if (matchIterator.i < matchResults.length)
                {
                    matchIterator.i += 1;
                    return {
                        value: matchResults[matchIterator.i - 1],
                        done: false
                    };
                }
                else
                {
                    return {
                        value: undefined,
                        done: true
                    };
                }
            },
            expectedMatches: function() {
                return matchResults.length;
            }
        }
        return matchIterator;
    }
}

export function wrapIteratorSource(
    iteratorSource: () => MatchIterator,
    resultWrapper: (result: MatchResult) => MatchResult ): () => MatchIterator
{
    let newSource: () => MatchIterator = () => {
        let wrappedIterator = iteratorSource()
        let iterator = {
            wrappedIterator: wrappedIterator,
            next: () => {
                let result = iterator.wrappedIterator.next();
                if (result.done)
                {
                    return result;
                }
                else
                {
                    result.value = resultWrapper(result.value)
                }
                return result;
            },
            expectedMatches: wrappedIterator.expectedMatches
        }
        return iterator;
    }
    Object.assign(newSource.prototype, iteratorSource)
    return newSource;
}

const hashColourRegex = /^\#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/;

export function colourNameToHex(colour: string): string|undefined
{
    if (colour.match(hashColourRegex))
    {
        return colour;
    }
    let colours: {[index: string]: string} = {"aliceblue":"#f0f8ff","antiquewhite":"#faebd7","aqua":"#00ffff","aquamarine":"#7fffd4","azure":"#f0ffff",
    "beige":"#f5f5dc","bisque":"#ffe4c4","black":"#000000","blanchedalmond":"#ffebcd","blue":"#0000ff","blueviolet":"#8a2be2","brown":"#a52a2a","burlywood":"#deb887",
    "cadetblue":"#5f9ea0","chartreuse":"#7fff00","chocolate":"#d2691e","coral":"#ff7f50","cornflowerblue":"#6495ed","cornsilk":"#fff8dc","crimson":"#dc143c","cyan":"#00ffff",
    "darkblue":"#00008b","darkcyan":"#008b8b","darkgoldenrod":"#b8860b","darkgray":"#a9a9a9","darkgreen":"#006400","darkkhaki":"#bdb76b","darkmagenta":"#8b008b","darkolivegreen":"#556b2f",
    "darkorange":"#ff8c00","darkorchid":"#9932cc","darkred":"#8b0000","darksalmon":"#e9967a","darkseagreen":"#8fbc8f","darkslateblue":"#483d8b","darkslategray":"#2f4f4f","darkturquoise":"#00ced1",
    "darkviolet":"#9400d3","deeppink":"#ff1493","deepskyblue":"#00bfff","dimgray":"#696969","dodgerblue":"#1e90ff",
    "firebrick":"#b22222","floralwhite":"#fffaf0","forestgreen":"#228b22","fuchsia":"#ff00ff",
    "gainsboro":"#dcdcdc","ghostwhite":"#f8f8ff","gold":"#ffd700","goldenrod":"#daa520","gray":"#808080","green":"#008000","greenyellow":"#adff2f",
    "honeydew":"#f0fff0","hotpink":"#ff69b4",
    "indianred ":"#cd5c5c","indigo":"#4b0082","ivory":"#fffff0","khaki":"#f0e68c",
    "lavender":"#e6e6fa","lavenderblush":"#fff0f5","lawngreen":"#7cfc00","lemonchiffon":"#fffacd","lightblue":"#add8e6","lightcoral":"#f08080","lightcyan":"#e0ffff","lightgoldenrodyellow":"#fafad2",
    "lightgrey":"#d3d3d3","lightgreen":"#90ee90","lightpink":"#ffb6c1","lightsalmon":"#ffa07a","lightseagreen":"#20b2aa","lightskyblue":"#87cefa","lightslategray":"#778899","lightsteelblue":"#b0c4de",
    "lightyellow":"#ffffe0","lime":"#00ff00","limegreen":"#32cd32","linen":"#faf0e6",
    "magenta":"#ff00ff","maroon":"#800000","mediumaquamarine":"#66cdaa","mediumblue":"#0000cd","mediumorchid":"#ba55d3","mediumpurple":"#9370d8","mediumseagreen":"#3cb371","mediumslateblue":"#7b68ee",
    "mediumspringgreen":"#00fa9a","mediumturquoise":"#48d1cc","mediumvioletred":"#c71585","midnightblue":"#191970","mintcream":"#f5fffa","mistyrose":"#ffe4e1","moccasin":"#ffe4b5",
    "navajowhite":"#ffdead","navy":"#000080",
    "oldlace":"#fdf5e6","olive":"#808000","olivedrab":"#6b8e23","orange":"#ffa500","orangered":"#ff4500","orchid":"#da70d6",
    "palegoldenrod":"#eee8aa","palegreen":"#98fb98","paleturquoise":"#afeeee","palevioletred":"#d87093","papayawhip":"#ffefd5","peachpuff":"#ffdab9","peru":"#cd853f","pink":"#ffc0cb","plum":"#dda0dd","powderblue":"#b0e0e6","purple":"#800080",
    "rebeccapurple":"#663399","red":"#ff0000","rosybrown":"#bc8f8f","royalblue":"#4169e1",
    "saddlebrown":"#8b4513","salmon":"#fa8072","sandybrown":"#f4a460","seagreen":"#2e8b57","seashell":"#fff5ee","sienna":"#a0522d","silver":"#c0c0c0","skyblue":"#87ceeb","slateblue":"#6a5acd","slategray":"#708090","snow":"#fffafa","springgreen":"#00ff7f","steelblue":"#4682b4",
    "tan":"#d2b48c","teal":"#008080","thistle":"#d8bfd8","tomato":"#ff6347","turquoise":"#40e0d0",
    "violet":"#ee82ee",
    "wheat":"#f5deb3","white":"#ffffff","whitesmoke":"#f5f5f5",
    "yellow":"#ffff00","yellowgreen":"#9acd32"};

    if (typeof colours[colour.toLowerCase()] != 'undefined')
        return colours[colour.toLowerCase()];

    return undefined;
}

export function hexToRGBA(hexString: string): [number, number, number, number] {
    let inHexFormat = hexString.match(hashColourRegex)
    if (! inHexFormat)
    {
        throw "Hex colour " + hexString + " was not recognised";
    }
    return [
        parseInt(hexString.substring(1, 3), 16),
        parseInt(hexString.substring(3, 5), 16),
        parseInt(hexString.substring(5, 7), 16),
        // Alpha channel should be set to 255 to make it visible
        hexString.length === 9 ? parseInt(hexString.substring(7, 9), 16): 255
    ];
}


let lastGeneratedId = 0;
export let IMAGE_SAVE_ATTRIBUTE = 'data-save'

export function createOrGetIconCanvas(width:number = 16, height:number = 16): HTMLCanvasElement {
    let canvasElement: HTMLCanvasElement = null;
    if (document.querySelector('#icon-canvas')) {
        canvasElement = document.querySelector('canvas#icon-canvas');
    }
    else {
        canvasElement = document.createElement('canvas');
        canvasElement.setAttribute('width', "" + width);
        canvasElement.setAttribute('height', "" + height);
        canvasElement.setAttribute('id', 'icon-canvas')
        document.querySelector('body').prepend(canvasElement);
    }
    return canvasElement;
}

export function generateId(): string
{
    let canvasElement: HTMLCanvasElement = createOrGetIconCanvas(16, 16);
    let ctxt = canvasElement.getContext('2d');
    let imageData = ctxt.getImageData(0, 0 , 16, 16);
    let data = imageData.data
    let colourOptions = ['white', 'black', 'red', 'blue', 'green', 'yellow']
    let colourCodes = Array<[r: number, g: number, b: number, a: number]>(colourOptions.length);
    for (let i = 0; i < colourOptions.length; i++)
    {
        colourCodes[i] = hexToRGBA(colourNameToHex(colourOptions[i]))
    }
    lastGeneratedId += 1;
    let imageId = "generated" + lastGeneratedId;
    let existingSubgrid = getSubgridById(imageId)
    while (existingSubgrid)
    {
        lastGeneratedId += 1;
        imageId = "generated" + lastGeneratedId
        existingSubgrid = getSubgridById(imageId);
    }
    if (lastGeneratedId > 1000)
    {
        throw "The dodgy id generation done by generateId has outgrown its usefulness, it will start repeating soon"
    }
    let currentId = lastGeneratedId;
    let xOffset = 0, yOffset = 0;
    for (let i = 0; i < 4; i++)
    {
        let chosenColour = colourCodes[currentId % 6];
        console.log("chosenColour: ", chosenColour)
        currentId = Math.floor(currentId / 6)
        let baseImageIndex = xOffset * 4 + yOffset * 16 * 4
        for (let j = 0; j < 8; j++)
        {
            let imageXIndex = baseImageIndex + j * 4;
            for (let k = 0; k < 8; k++)
            {
                let imageIndex = imageXIndex + k * 16 * 4;
                data[imageIndex] = chosenColour[0];
                data[imageIndex + 1] = chosenColour[1];
                data[imageIndex + 2] = chosenColour[2];
                data[imageIndex + 3] = chosenColour[3];
            }
        }
        if (currentId === 0)
        {
            break
        }
        xOffset = (xOffset + 8) % 16
        if (xOffset === 0)
        {
            yOffset = (yOffset + 8) % 16
        }
    }
    ctxt.putImageData(imageData, 0, 0);
    let image = new Image(16, 16)
    image.setAttribute("src", canvasElement.toDataURL('image/png'))
    image.setAttribute("id", imageId)
    image.setAttribute(IMAGE_SAVE_ATTRIBUTE, 'true')
    document.querySelector('#icons').append(image)
    canvasElement.remove();
    return imageId;
}