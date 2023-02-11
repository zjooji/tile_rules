//# sourceMappingURL=icons.js.map
import {RectCell} from './cell/RectCell';
import { COLOR_GREY, GU } from './common';
import { getSubgridById, paintGrid } from './grid/EditorGrid';

const hashColourRegex = /^\#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/;

function colourNameToHex(colour: string): string|undefined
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

function hexToRGBA(hexString: string): [number, number, number, number] {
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

export let IMAGE_SAVE_ATTRIBUTE = 'data-save'

export let icons = {
    //TODO: We should probably just store proper image data instead of the current junk
    norasPicture: [
        ["pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink"],
        ["pink","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","pink"],
        ["pink","yellow","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","yellow","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","yellow","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","yellow","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","yellow","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","yellow","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","yellow","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","yellow","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","yellow","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","yellow","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","yellow","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","yellow","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","yellow","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","yellow","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","yellow","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","yellow","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","yellow","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","yellow","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","yellow","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","yellow","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","yellow","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","yellow","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","yellow","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","yellow","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","yellow","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","yellow","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","yellow","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","yellow","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","yellow","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","yellow","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","yellow","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","yellow","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","yellow","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","yellow","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","yellow","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","green","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","red","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","blue","cyan","yellow","pink"],
        ["pink","yellow","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","cyan","yellow","pink"],
        ["pink","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","pink"],
        ["pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink","pink"]
    ],
    pencilTool: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","black","black","black","red"  ,"red"  ,"red"  ,"white"],
        ["white","white","white","white","white","white","white","white","black","white","white","white","black","red"  ,"red"  ,"white"],
        ["white","white","white","white","white","white","white","black","black","black","white","white","black","black","red"  ,"white"],
        ["white","white","white","white","white","white","black","red"  ,"red"  ,"red"  ,"black","black","white","white","black","white"],
        ["white","white","white","white","white","black","red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"black","white","white","black","white"],
        ["white","white","white","white","black","red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"black","white","black","white"],
        ["white","white","white","black","red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"black","black","white","white"],
        ["white","white","black","red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"black","white","white","white"],
        ["white","black","red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"black","white","white","white","white"],
        ["white","black","black","red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"black","white","white","white","white","white"],
        ["white","white","black","black","red"  ,"red"  ,"red"  ,"red"  ,"red"  ,"black","white","white","white","white","white","white"],
        ["white","white","white","black","black","red"  ,"red"  ,"red"  ,"black","white","white","white","white","white","white","white"],
        ["white","white","white","white","black","black","red"  ,"black","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","black","black","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    hand: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","black","black","black","black","black","white","white","white","white","white"],
        ["white","white","white","white","white","black","white","white","white","white","black","white","white","white","white"],
        ["white","black","black","black","black","black","black","black","black","white","white","black","white","white","white"],
        ["white","black","white","white","white","white","white","white","white","white","white","white","black","white","white"],
        ["black","black","black","black","black","black","white","white","white","white","white","white","black","white","white"],
        ["black","white","white","white","white","white","white","white","white","white","white","white","black","white","white"],
        ["black","black","black","black","black","black","white","white","white","white","white","white","black","white","white"],
        ["white","black","white","white","white","white","white","white","white","white","white","white","black","white","white"],
        ["white","black","black","black","black","black","white","white","white","white","white","white","black","white","white"],
        ["white","white","black","white","white","white","white","white","white","white","white","black","white","white","white"],
        ["white","white","black","black","black","black","black","black","black","black","black","white","white","white","white"],
        ["white","white","black","black","black","black","black","black","black","black","black","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    claw: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","black","black","white","white","black","black","white","white","white","white","white"],
        ["white","white","white","white","black","black","white","white","white","white","black","black","white","white","white","white"],
        ["white","white","white","black","black","white","white","white","white","white","white","black","black","white","white","white"],
        ["white","white","white","black","white","white","white","white","white","white","white","white","black","white","white","white"],
        ["white","white","white","black","white","white","white","white","white","white","white","white","black","white","white","white"],
        ["white","white","white","black","white","white","white","white","white","white","white","white","black","white","white","white"],
        ["white","white","white","black","black","white","white","white","white","white","white","black","black","white","white","white"],
        ["white","white","white","white","black","black","white","white","white","white","black","black","white","white","white","white"],
        ["white","white","white","white","white","black","black","white","white","black","black","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","black","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","black","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","black","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","black","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","black","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    pointer: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","black","black","black","black","black","black","black","black","black","black","black","black","white","white","white"],
        ["white","black","white","white","white","white","white","white","white","white","white","white","black","white","white","white"],
        ["white","black","black","white","white","white","white","white","white","white","white","black","white","white","white","white"],
        ["white","white","black","black","white","white","white","white","white","white","black","black","white","white","white","white"],
        ["white","white","white","black","black","white","white","white","white","white","white","black","black","white","white","white"],
        ["white","white","white","white","black","black","white","white","white","black","white","white","white","black","black","white"],
        ["white","white","white","white","white","black","black","white","white","black","black","black","white","white","black","white"],
        ["white","white","white","white","white","white","black","black","white","black","white","white","black","black","black","white"],
        ["white","white","white","white","white","white","white","black","white","black","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","black","black","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    play: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","black","black","black","black","black","black","black","black","black","black","black","black","black","black","white"],
        ["white","white","black","black","black","black","black","black","black","black","black","black","black","black","white","white"],
        ["white","white","white","black","black","black","black","black","black","black","black","black","black","white","white","white"],
        ["white","white","white","white","black","black","black","black","black","black","black","black","white","white","white","white"],
        ["white","white","white","white","white","black","black","black","black","black","black","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","black","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    pause: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","black","black","black","black","black","black","black","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","black","black","black","black","black","black","black","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    step: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","black","black","black","white","white","white","white"],
        ["white","white","white","white","black","black","black","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","black","black","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","black","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","black","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","black","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","black","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","black","black","white","white","white","white","black","white","white","white","white","white","white"],
        ["white","white","white","white","black","black","black","white","white","black","black","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","black","black","black","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","black","black","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","black","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    bin: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","black","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","black","black","black","black","black","black","black","black","black","black","black","black","white"],
        ["white","white","white","black","white","white","white","white","white","white","white","white","white","white","black","white"],
        ["white","white","white","black","black","black","black","black","black","black","black","black","white","white","black","white"],
        ["white","black","black","black","white","white","white","white","white","white","white","white","white","white","black","white"],
        ["white","black","white","black","black","black","black","black","black","black","black","black","black","white","black","white"],
        ["white","black","black","black","white","white","white","white","white","white","white","white","white","white","black","white"],
        ["white","white","white","black","black","black","black","black","black","black","black","black","white","white","black","white"],
        ["white","white","white","black","white","white","white","white","white","white","white","white","white","white","black","white"],
        ["white","white","white","black","black","black","black","black","black","black","black","black","black","black","black","white"],
        ["white","white","white","black","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    expandArrows: [
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","black","black","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","black","black","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"]
    ],
    rightArrow: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","white","white","white","white","white","white","white"],
        ["white","white","black","black","black","black","black","black","black","black","black","black","black","white","white","white"],
        ["white","white","white","black","black","black","black","black","black","black","black","black","white","white","white","white"],
        ["white","white","white","white","black","black","black","black","black","black","black","white","white","white","white","white"],
        ["white","white","white","white","white","black","black","black","black","black","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    horizontalDots: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    verticalDots: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","black","black","white","white","white","black","black","white","white","white","black","black","white","white"],
        ["white","white","black","black","white","white","white","black","black","white","white","white","black","black","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    fSlashDots: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","black","black","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","black","black","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","black","black","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","black","black","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    bSlashDots: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","black","black","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","black","black","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","black","black","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","black","black","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    target: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","black","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","black","white","white","white","white","white","white","black","white","white","white","white"],
        ["white","white","black","black","black","black","white","white","white","white","black","black","black","black","white","white"],
        ["white","white","black","black","black","black","white","white","white","white","black","black","black","black","white","white"],
        ["white","white","white","white","black","white","white","white","white","white","white","black","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","black","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    centerDot: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    mouseMove: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","black","black","white","white","white","white","white"],
        ["white","white","black","white","white","black","white","white","white","white","black","white","white","black","white","white"],
        ["white","black","black","white","white","black","black","black","white","white","black","white","white","black","black","white"],
        ["white","white","black","white","white","black","white","white","white","white","black","white","white","black","white","white"],
        ["white","white","white","white","white","white","black","black","black","black","black","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    paintCanvas: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","black","black","black","black","black","black","black","white","white","white","white"],
        ["white","white","white","white","black","white","white","white","white","white","white","black","black","white","white","white"],
        ["white","white","white","white","black","white","white","white","white","white","white","white","black","white","white","white"],
        ["white","white","white","white","black","white","white","white","black","black","white","white","white","black","white","white"],
        ["white","white","white","white","white","black","white","white","black","black","white","white","white","black","white","white"],
        ["white","white","white","white","white","black","white","white","white","white","white","white","white","black","black","white"],
        ["white","white","black","black","black","black","white","white","white","white","red","red","white","white","black","white"],
        ["white","black","white","white","white","white","white","white","white","white","red","red","white","white","black","white"],
        ["white","black","white","white","white","white","white","white","white","white","white","white","white","white","black","white"],
        ["white","black","white","blue","blue","white","white","white","white","pink","pink","white","white","white","black","white"],
        ["white","black","white","blue","blue","white","cyan","cyan","white","pink","pink","white","white","black","black","white"],
        ["white","black","black","white","white","white","cyan","cyan","white","white","white","white","black","black","white","white"],
        ["white","white","black","black","white","white","white","white","white","white","white","black","black","white","white","white"],
        ["white","white","white","black","black","black","black","black","black","black","black","black","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    dropLeft: [
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","black","#FFFFFF00","black","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","black","#FFFFFF00","black","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","black","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"]
    ],
    plusBox: [
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","black","black","black","black","black","black","black","black","black","black","black","black","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","black","#FFFFFF00","black","black","black","black","black","black","black","black","#FFFFFF00","black","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","black","#FFFFFF00","black","black","black","black","black","black","black","black","#FFFFFF00","black","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","black","black","black","black","black","black","black","black","black","black","black","black","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"]
    ],
    crossBox: [
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","black","black","black","black","black","black","black","black","black","black","black","black","black","black","#FFFFFF00"],
        ["#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00"],
        ["#FFFFFF00","black","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","black","#FFFFFF00"],
        ["#FFFFFF00","black","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","black","#FFFFFF00"],
        ["#FFFFFF00","black","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","black","#FFFFFF00"],
        ["#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00"],
        ["#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00"],
        ["#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00"],
        ["#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00"],
        ["#FFFFFF00","black","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","black","#FFFFFF00"],
        ["#FFFFFF00","black","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","black","#FFFFFF00"],
        ["#FFFFFF00","black","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","black","#FFFFFF00"],
        ["#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00"],
        ["#FFFFFF00","black","black","black","black","black","black","black","black","black","black","black","black","black","black","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"]
    ],
    tick: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","black","black","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","black","black","black","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","black","black","black","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","black","black","black","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","black","black","black","white"],
        ["white","white","white","white","white","white","white","white","white","white","black","black","black","black","white","white"],
        ["white","white","white","white","white","white","white","white","black","black","black","black","black","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","black","black","white","white","white","white","white"],
        ["white","white","white","white","black","black","black","black","black","white","white","white","white","white","white","white"],
        ["white","white","black","black","black","black","black","white","white","white","white","white","white","white","white","white"],
        ["white","black","black","black","black","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","black","black","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    cross: [
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","white","white","white","white","white","white","white","white","white","white","white","white","white","white","#FFFFFF00"],
        ["#FFFFFF00","white","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","white","#FFFFFF00"],
        ["#FFFFFF00","white","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","white","#FFFFFF00"],
        ["#FFFFFF00","white","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","white","white","#FFFFFF00"],
        ["#FFFFFF00","white","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","white","#FFFFFF00"],
        ["#FFFFFF00","white","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","white","#FFFFFF00"],
        ["#FFFFFF00","white","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","white","white","#FFFFFF00"],
        ["#FFFFFF00","white","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","white","white","#FFFFFF00"],
        ["#FFFFFF00","white","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","white","white","#FFFFFF00"],
        ["#FFFFFF00","white","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","white","white","#FFFFFF00"],
        ["white","white","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","white","white","#FFFFFF00"],
        ["#FFFFFF00","white","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","white","#FFFFFF00"],
        ["#FFFFFF00","white","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","white","#FFFFFF00"],
        ["#FFFFFF00","white","white","white","white","white","white","white","white","white","white","white","white","white","white","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"]
    ],
    keyDown: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["black","black","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","black","black","white","white","white","white","white","white","white","black","black","black","black","black","white"],
        ["white","white","black","black","black","black","white","white","white","black","white","white","white","white","white","white"],
        ["white","white","white","white","white","black","black","white","white","black","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","white","white","black","white","white","white","black","white","white"],
        ["white","white","black","black","black","black","white","black","white","black","white","black","black","black","black","white"],
        ["black","white","black","white","white","black","black","black","white","black","white","black","black","black","black","white"],
        ["black","black","black","white","white","white","black","black","white","black","white","white","white","black","white","white"],
        ["white","black","black","black","white","black","black","white","white","black","white","white","white","white","white","white"],
        ["white","white","white","black","black","black","white","white","white","black","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","black","black","black","black","black","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    wKey: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","black","black","black","black","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","black","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","black","black","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","black","black","black","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","black","black","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","black","black","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","black","black","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","black","black","black","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","black","black","white","white","white","white"],
        ["white","white","white","white","white","white","white","black","black","black","white","white","white","white","white","white"],
        ["white","white","white","white","black","black","black","black","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    sKey: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","black","black","black","white","white","white","white","black","white","white","white","white"],
        ["white","white","white","black","black","white","black","black","white","white","white","black","black","white","white","white"],
        ["white","white","white","black","white","white","white","black","black","white","white","white","black","white","white","white"],
        ["white","white","white","black","white","white","white","white","black","white","white","white","black","white","white","white"],
        ["white","white","white","black","black","white","white","white","black","black","white","black","black","white","white","white"],
        ["white","white","white","white","black","white","white","white","white","black","black","black","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    aKey: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","black","white","white","black","black","black","black","white","white","white"],
        ["white","white","white","white","white","black","white","white","white","black","white","white","black","white","white","white"],
        ["white","white","white","white","white","black","white","white","black","black","white","white","black","white","white","white"],
        ["white","white","white","white","white","black","white","white","black","white","white","white","black","white","white","white"],
        ["white","white","white","white","white","black","white","white","black","white","white","black","black","white","white","white"],
        ["white","white","white","white","white","black","white","white","black","black","black","black","white","white","white","white"],
        ["white","white","white","white","white","black","black","black","black","black","black","black","black","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","black","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    dKey: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","black","black","black","black","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","black","white","white","black","white","white","white"],
        ["white","white","white","white","white","white","white","white","black","black","white","white","black","white","white","white"],
        ["white","white","white","white","white","white","white","white","black","white","white","white","black","white","white","white"],
        ["white","white","white","white","white","white","white","white","black","white","white","black","black","white","white","white"],
        ["white","white","white","white","white","white","white","white","black","black","black","black","white","white","white","white"],
        ["white","white","black","black","black","black","black","black","black","black","black","black","black","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    equal: [["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","black","black","white","white","white","black","black","white","white","white","white"],["white","white","white","white","white","black","black","white","white","white","black","black","white","white","white","white"],["white","white","white","white","white","black","black","white","white","white","black","black","white","white","white","white"],["white","white","white","white","white","black","black","white","white","white","black","black","white","white","white","white"],["white","white","white","white","white","black","black","white","white","white","black","black","white","white","white","white"],["white","white","white","white","white","black","black","white","white","white","black","black","white","white","white","white"],["white","white","white","white","white","black","black","white","white","white","black","black","white","white","white","white"],["white","white","white","white","white","black","black","white","white","white","black","black","white","white","white","white"],["white","white","white","white","white","black","black","white","white","white","black","black","white","white","white","white"],["white","white","white","white","white","black","black","white","white","white","black","black","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]],
    notEqual: [["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","red","red","white"],["white","white","white","white","white","white","white","white","white","white","white","white","red","red","red","white"],["white","white","white","white","white","black","black","white","white","white","black","red","red","red","white","white"],["white","white","white","white","white","black","black","white","white","white","red","red","red","white","white","white"],["white","white","white","white","white","black","black","white","white","red","red","red","white","white","white","white"],["white","white","white","white","white","black","black","white","red","red","red","black","white","white","white","white"],["white","white","white","white","white","black","black","red","red","red","black","black","white","white","white","white"],["white","white","white","white","white","black","red","red","red","white","black","black","white","white","white","white"],["white","white","white","white","white","red","red","red","white","white","black","black","white","white","white","white"],["white","white","white","white","red","red","red","white","white","white","black","black","white","white","white","white"],["white","white","white","red","red","red","black","white","white","white","black","black","white","white","white","white"],["white","white","red","red","red","black","black","white","white","white","black","black","white","white","white","white"],["white","red","red","red","white","white","white","white","white","white","white","white","white","white","white","white"],["white","red","red","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]],
    match: [["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","white","white","white","white"],["white","#CCCCCC","black","black","black","black","#CCCCCC","white","white","white","white","#CCCCCC","white","white","white","white"],["white","#CCCCCC","black","black","black","black","#CCCCCC","white","white","white","green","green","white","white","white","white"],["white","#CCCCCC","black","black","black","black","#CCCCCC","white","white","white","green","green","green","white","white","white"],["white","#CCCCCC","black","black","black","black","#CCCCCC","white","white","white","green","green","green","green","white","white"],["white","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","green","green","green","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","green","green","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","green","green","white"],["white","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","green","green","green","green","white"],["white","#CCCCCC","black","black","black","black","#CCCCCC","white","green","green","green","green","green","white","white","white"],["white","#CCCCCC","black","black","black","black","#CCCCCC","green","green","green","green","#CCCCCC","white","white","white","white"],["white","#CCCCCC","black","black","black","green","green","green","green","white","white","#CCCCCC","white","white","white","white"],["white","#CCCCCC","black","black","green","green","green","green","white","white","white","#CCCCCC","white","white","white","white"],["white","#CCCCCC","#CCCCCC","#CCCCCC","green","green","green","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]],
    noMatch: [["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","white","white","white","white"],["white","#CCCCCC","black","black","black","black","#CCCCCC","white","white","white","white","#CCCCCC","white","white","white","white"],["white","#CCCCCC","black","black","black","black","#CCCCCC","white","white","white","white","#CCCCCC","white","white","white","white"],["white","#CCCCCC","black","black","black","black","#CCCCCC","white","red","white","white","#CCCCCC","white","white","red","white"],["white","#CCCCCC","black","black","black","black","#CCCCCC","white","red","red","white","#CCCCCC","white","red","red","white"],["white","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","red","red","#CCCCCC","red","red","white","white"],["white","white","white","white","white","white","white","white","white","white","red","red","red","white","white","white"],["white","white","white","white","white","white","white","white","white","white","red","red","red","white","white","white"],["white","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","red","red","#CCCCCC","red","red","white","white"],["white","#CCCCCC","black","black","black","black","#CCCCCC","white","red","red","white","#CCCCCC","white","red","red","white"],["white","#CCCCCC","black","black","black","black","#CCCCCC","white","red","white","white","#CCCCCC","white","white","red","white"],["white","#CCCCCC","black","black","black","black","#CCCCCC","white","white","white","white","#CCCCCC","white","white","white","white"],["white","#CCCCCC","black","black","black","black","#CCCCCC","white","white","white","white","#CCCCCC","white","white","white","white"],["white","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]],
    saveIcon: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","black","black","black","black","black","black","black","black","black","black","black","black","black","white","white"],
        ["white","black","black","black","black","black","black","black","black","black","black","black","black","black","white","white"],
        ["white","black","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","black","black","white","white","white","white","white","black","white","white"],
        ["white","black","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","black","black","white","white","white","white","white","black","white","white"],
        ["white","black","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","black","black","white","white","white","white","white","black","white","white"],
        ["white","black","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","black","black","white","white","white","white","white","black","white","white"],
        ["white","black","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","black","black","white","white","white","white","white","black","white","white"],
        ["white","black","#CCCCCC","black","black","#CCCCCC","black","black","white","white","white","white","white","black","white","white"],
        ["white","black","#CCCCCC","black","black","#CCCCCC","black","black","white","white","white","white","white","black","white","white"],
        ["white","black","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","black","black","white","white","white","white","white","black","white","white"],
        ["white","black","black","black","black","black","black","black","black","black","black","black","black","black","white","white"],
        ["white","black","black","black","black","black","black","black","black","black","black","black","black","black","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    openFileIcon: [["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","black","black","black","black","black","black","black","black","black","black","black","white","white"],["white","white","black","black","white","white","black","white","white","white","white","white","white","black","white","white"],["white","white","black","white","white","white","black","white","white","white","white","white","white","black","white","white"],["white","white","black","white","white","white","black","white","white","white","white","white","white","black","white","white"],["white","white","black","white","white","white","black","white","white","white","white","white","white","black","white","white"],["white","white","black","white","white","white","black","white","white","white","white","white","white","black","white","white"],["white","white","black","black","white","white","black","white","white","white","white","white","white","black","white","white"],["white","white","white","black","black","white","black","white","white","white","white","white","white","black","white","white"],["white","white","white","white","black","white","black","white","white","white","white","white","white","black","white","white"],["white","white","white","white","black","white","black","white","white","white","white","white","white","black","white","white"],["white","white","white","white","black","white","black","white","white","white","white","white","white","black","white","white"],["white","white","white","white","black","white","black","white","white","white","white","white","white","black","white","white"],["white","white","white","white","black","black","black","black","black","black","black","black","black","black","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]],
    coreData: [
        ["lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow"],
        ["lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","yellow","yellow","yellow","yellow","yellow","yellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow"],
        ["lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow"],
        ["lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","yellow","yellow","yellow","orange","orange","orange","orange","yellow","yellow","yellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow"],
        ["lightgoldenrodyellow","lightgoldenrodyellow","yellow","yellow","yellow","orange","orange","orange","orange","orange","orange","yellow","yellow","yellow","lightgoldenrodyellow","lightgoldenrodyellow"],
        ["lightgoldenrodyellow","yellow","yellow","yellow","orange","orange","orange","red","red","orange","orange","orange","yellow","yellow","yellow","lightgoldenrodyellow"],
        ["lightgoldenrodyellow","yellow","yellow","orange","orange","orange","red","red","red","red","orange","orange","orange","yellow","yellow","lightgoldenrodyellow"],
        ["lightgoldenrodyellow","yellow","yellow","orange","orange","red","red","red","red","red","red","orange","orange","yellow","yellow","lightgoldenrodyellow"],
        ["lightgoldenrodyellow","yellow","yellow","orange","orange","red","red","red","red","red","red","orange","orange","yellow","yellow","lightgoldenrodyellow"],
        ["lightgoldenrodyellow","yellow","yellow","orange","orange","orange","red","red","red","red","orange","orange","orange","yellow","yellow","lightgoldenrodyellow"],
        ["lightgoldenrodyellow","yellow","yellow","yellow","orange","orange","orange","red","red","orange","orange","orange","yellow","yellow","yellow","lightgoldenrodyellow"],
        ["lightgoldenrodyellow","lightgoldenrodyellow","yellow","yellow","yellow","orange","orange","orange","orange","orange","orange","yellow","yellow","yellow","lightgoldenrodyellow","lightgoldenrodyellow"],
        ["lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","yellow","yellow","yellow","orange","orange","orange","orange","yellow","yellow","yellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow"],
        ["lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","yellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow"],
        ["lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","yellow","yellow","yellow","yellow","yellow","yellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow"],
        ["lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow","lightgoldenrodyellow"]
    ],
    positionLinked: [
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","green","green","green","green","green","green","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","green","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","green","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","green","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","green","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","green","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","green","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","green","#FFFFFF00","#FFFFFF00","black","black","green","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","green","green","green","black","green","green","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","green","green","black","green","green","green","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","green","black","black","#FFFFFF00","#FFFFFF00","green","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","green","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","green","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","green","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","green","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","green","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","green","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","green","green","green","green","green","green","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"]
    ],
    positionUnlinked: [
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","green","green","green","green","green","green","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","green","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","green","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","green","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","green","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","green","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","green","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","green","#FFFFFF00","#FFFFFF00","black","black","green","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","green","green","green","black","green","green","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","green","green","black","green","green","green","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","green","black","black","#FFFFFF00","#FFFFFF00","green","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","green","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","green","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","green","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","green","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","green","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","green","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","green","green","green","green","green","green","#FFFFFF00"],
        ["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"]
    ],
    randomOne: [
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],
        ["white","black","black","black","red","black","black","black","black","black","black","green","black","black","black","white"],
        ["white","black","white","white","red","red","white","black","black","white","white","green","green","white","black","white"],
        ["white","black","white","white","white","red","red","black","black","white","white","white","green","green","black","white"],
        ["white","black","white","white","red","red","white","black","black","white","white","green","green","white","black","white"],
        ["white","black","white","red","red","white","white","black","black","white","green","green","white","white","black","white"],
        ["white","black","red","red","white","white","white","black","black","green","green","white","white","white","black","white"],
        ["white","red","red","black","black","black","black","black","green","green","black","black","black","black","black","white"],
        ["white","black","black","black","red","black","black","black","black","black","black","red","black","black","black","white"],
        ["white","black","white","white","red","red","white","black","black","white","white","red","red","white","black","white"],
        ["white","black","white","white","white","red","red","black","black","white","white","white","red","red","black","white"],
        ["white","black","white","white","red","red","white","black","black","white","white","red","red","white","black","white"],
        ["white","black","white","red","red","white","white","black","black","white","red","red","white","white","black","white"],
        ["white","black","red","red","white","white","white","black","black","red","red","white","white","white","black","white"],
        ["white","red","red","black","black","black","black","black","red","red","black","black","black","black","black","white"],
        ["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]
    ],
    gridPosition: [
        ["#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC"],
        ["#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC"],
        ["white","white","white","white","white","white","#CCCCCC","#CCCCCC","white","white","white","white","white","white","white","white"],
        ["white","white","white","red","red","red","red","red","white","white","white","white","white","white","white","white"],
        ["white","white","red","red","red","red","red","red","red","red","white","white","white","white","white","white"],
        ["white","red","red","red","red","white","#CCCCCC","red","red","red","red","red","white","white","white","white"],
        ["white","red","red","red","white","white","#CCCCCC","#CCCCCC","red","red","red","red","red","white","white","white"],
        ["white","red","red","white","white","white","#CCCCCC","#CCCCCC","white","red","red","red","red","red","red","white"],
        ["white","red","red","white","white","white","#CCCCCC","#CCCCCC","white","red","red","red","red","red","red","white"],
        ["white","red","red","red","white","white","#CCCCCC","#CCCCCC","red","red","red","red","red","white","white","white"],
        ["white","red","red","red","red","white","#CCCCCC","red","red","red","red","red","white","white","white","white"],
        ["white","white","red","red","red","red","red","red","red","red","white","white","white","white","white","white"],
        ["white","white","white","red","red","red","red","red","white","white","white","white","white","white","white","white"],
        ["white","white","white","white","white","white","#CCCCCC","#CCCCCC","white","white","white","white","white","white","white","white"],
        ["#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC"],
        ["#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC"]
    ],
    memoryAll: [["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","black","black","black","black","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","black","black","black","black","black","black","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00"],["#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","red","red","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","red","yellow","yellow","red","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","black","black","black","red","yellow","yellow","yellow","yellow","red","black","black","black","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","black","black","black","red","yellow","yellow","yellow","yellow","yellow","yellow","red","black","black","black","#FFFFFF00"],["#FFFFFF00","black","black","black","red","yellow","yellow","yellow","yellow","yellow","yellow","red","black","black","black","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","black","black","black","red","yellow","yellow","yellow","yellow","red","black","black","black","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","red","yellow","yellow","red","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","red","red","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00"],["#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","black","black","black","black","black","black","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","black","black","black","black","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"]],
    memory1: [["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","yellow","yellow","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","yellow","yellow","yellow","yellow","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","yellow","yellow","black","black","yellow","yellow","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","yellow","yellow","black","black","yellow","yellow","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","yellow","yellow","yellow","yellow","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","yellow","yellow","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"]],
    memory2: [["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"]],
    memory3: [["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"]],
    memory4: [["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","black","black","black","black","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"]],
    memory5: [["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","black","black","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","black","black","black","black","#FFFFFF00","#FFFFFF00","black","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","black","black","#FFFFFF00","#FFFFFF00","#FFFFFF00"],["#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00","#FFFFFF00"]],
    scrollUpActive: [["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","black","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","black","black","white","white","white","white","white","white"],["white","white","white","white","white","white","white","black","black","black","white","white","white","white","white","white"],["white","white","white","white","white","white","black","black","black","black","white","white","white","white","white","white"],["white","white","white","white","white","white","black","black","black","black","white","white","white","white","white","white"],["white","white","white","white","white","white","white","black","black","black","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","black","black","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","black","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]],
    scrollUpInactive: [["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","#CCCCCC","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","#CCCCCC","#CCCCCC","white","white","white","white","white","white"],["white","white","white","white","white","white","white","#CCCCCC","#CCCCCC","#CCCCCC","white","white","white","white","white","white"],["white","white","white","white","white","white","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","white","white","white","white","white","white"],["white","white","white","white","white","white","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","white","white","white","white","white","white"],["white","white","white","white","white","white","white","#CCCCCC","#CCCCCC","#CCCCCC","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","#CCCCCC","#CCCCCC","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","#CCCCCC","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]],
    scrollDownActive: [["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","black","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","black","black","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","black","black","black","white","white","white","white","white","white","white"],["white","white","white","white","white","white","black","black","black","black","white","white","white","white","white","white"],["white","white","white","white","white","white","black","black","black","black","white","white","white","white","white","white"],["white","white","white","white","white","white","black","black","black","white","white","white","white","white","white","white"],["white","white","white","white","white","white","black","black","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","black","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]],
    scrollDownInactive: [["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","#CCCCCC","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","#CCCCCC","#CCCCCC","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","#CCCCCC","#CCCCCC","#CCCCCC","white","white","white","white","white","white","white"],["white","white","white","white","white","white","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","white","white","white","white","white","white"],["white","white","white","white","white","white","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","white","white","white","white","white","white"],["white","white","white","white","white","white","#CCCCCC","#CCCCCC","#CCCCCC","white","white","white","white","white","white","white"],["white","white","white","white","white","white","#CCCCCC","#CCCCCC","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","#CCCCCC","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]],
    scrollLeftActive: [["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],["white","white","white","white","white","white","black","black","black","black","white","white","white","white","white","white"],["white","white","white","white","white","black","black","black","black","black","black","white","white","white","white","white"],["white","white","white","white","black","black","black","black","black","black","black","black","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]],
    scrollLeftInactive: [["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","#CCCCCC","#CCCCCC","white","white","white","white","white","white","white"],["white","white","white","white","white","white","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","white","white","white","white","white","white"],["white","white","white","white","white","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","white","white","white","white","white"],["white","white","white","white","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]],
    scrollRightActive: [["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","black","black","black","black","black","black","black","black","white","white","white","white"],["white","white","white","white","white","black","black","black","black","black","black","white","white","white","white","white"],["white","white","white","white","white","white","black","black","black","black","white","white","white","white","white","white"],["white","white","white","white","white","white","white","black","black","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]],
    scrollRightInactive: [["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","white","white","white","white"],["white","white","white","white","white","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","white","white","white","white","white"],["white","white","white","white","white","white","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","white","white","white","white","white","white"],["white","white","white","white","white","white","white","#CCCCCC","#CCCCCC","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]],
    dropper: [["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","black","black","black","white","white"],["white","white","white","white","white","white","white","white","white","white","black","black","white","black","black","white"],["white","white","white","white","white","white","white","white","white","black","black","white","white","white","black","white"],["white","white","white","white","white","white","white","white","black","black","white","white","white","black","black","white"],["white","white","white","black","black","white","white","black","black","white","white","white","black","black","white","white"],["white","white","white","black","black","black","black","black","white","white","white","black","black","white","white","white"],["white","white","white","black","red","black","black","white","white","white","black","black","white","white","white","white"],["white","white","white","black","red","red","black","black","white","black","black","white","white","white","white","white"],["white","white","black","black","red","red","red","black","black","black","white","white","white","white","white","white"],["white","white","black","red","red","red","red","red","black","black","white","white","white","white","white","white"],["white","black","black","red","red","red","red","red","red","black","black","white","white","white","white","white"],["white","black","red","red","red","red","black","black","black","black","black","white","white","white","white","white"],["white","black","red","red","black","black","black","white","white","white","white","white","white","white","white","white"],["white","black","black","black","black","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]],
    makeIconCanvas(width:number = 16, height:number = 16): HTMLCanvasElement {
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
    },
    load(iconArray: string[][]) {
        for (let x: GU = 0 as GU; x < iconArray.length; x++) {
            for (let y: GU = 0 as GU; y < iconArray[x].length; y++) {
                let newCellValue = new RectCell(
                    (paintGrid.cellAt(x, y) as any).borderColour || COLOR_GREY,
                    iconArray[x][y]);
                paintGrid.update(x, y, newCellValue)
            }
        }
    },
    loadImage(imageElement: HTMLImageElement) {
        let canvasElement = this.makeIconCanvas();
        let ctxt: CanvasRenderingContext2D = canvasElement.getContext('2d');
        ctxt.drawImage(imageElement, 0, 0);
        let imageData: ImageData = ctxt.getImageData(0, 0, imageElement.width, imageElement.height);
        let data = imageData.data;
        for (let x: GU = 0 as GU; x < imageElement.width; x++) {
            for (let y: GU = 0 as GU; y < imageElement.height; y++) {
                let imageIndex = x * 4 + y * imageElement.width * 4;
                let fillColour: string;
                if (data[imageIndex] === 255 && data[imageIndex + 1] === 0 && data[imageIndex + 2] === 0) {
                    fillColour = 'red'
                }
                else if (data[imageIndex] === 0 && data[imageIndex + 1] === 0 && data[imageIndex + 2] === 0) {
                    fillColour = 'black'
                }
                else if (data[imageIndex] === 255 && data[imageIndex + 1] === 255 && data[imageIndex + 2] === 255 && data[imageIndex + 3] === 255) {
                    fillColour = 'white'
                }
                else if (data[imageIndex] === 255 && data[imageIndex + 1] === 255 && data[imageIndex + 2] === 255 && data[imageIndex + 3] === 0) {
                    fillColour = '#FFFFFF00'
                }
                else {
                    // TODO: could probably just implement this as a convert to # colour?
                    throw "Colour not implemented (" + data[imageIndex] + ", " + data[imageIndex + 1] + ", " + data[imageIndex + 2] + ")";
                }
                let newCellValue = new RectCell(
                    (paintGrid.cellAt(x, y) as any).borderColour || COLOR_GREY,
                    fillColour);
                paintGrid.update(x, y, newCellValue);
            }
        }
        ctxt.putImageData(imageData, 0, 0);
    },
    save(width: number = 16, height: number = 16) {
        var grid = [];
        for (var i = 0 as GU; i < width; i++) {
            for (var j = 0 as GU; j < height; j++) {
                if (j === 0) {
                    grid[i] = [];
                }

                grid[i][j] = (paintGrid.cellAt(i, j) as RectCell).fillColour;
            }
        }
        var json_div = document.createElement('div');
        json_div.innerText = JSON.stringify(grid);
        document.querySelector('body').prepend(json_div);
    },
    saveImage(width: number = 16, height: number = 16) {
        let canvasElement: HTMLCanvasElement = this.makeIconCanvas(width, height);
        let ctxt = canvasElement.getContext('2d');
        let imageData = ctxt.getImageData(0, 0 , width, height);
        let data = imageData.data
        for (let x = 0 as GU; x < width; x++) {
            for (let y = 0 as GU; y < height; y++) {
                let fillColour = (paintGrid.cellAt(x, y) as RectCell).fillColour;
                let imageIndex = x * 4 + y * 16 * 4;
                //data[imageIndex] = 255;
                //data[imageIndex + 1] = 255;
                //data[imageIndex + 2] = 255;
                //data[imageIndex + 3] = 255;
                let values = hexToRGBA(colourNameToHex(fillColour))
                data[imageIndex] = values[0];
                data[imageIndex + 1] = values[1];
                data[imageIndex + 2] = values[2];
                data[imageIndex + 3] = values[3];
                // if (fillColour === 'red') {
                //     data[imageIndex + 1] = 0;
                //     data[imageIndex + 2] = 0;
                // }
                // else if (fillColour === 'black') {
                //     data[imageIndex] = 0;
                //     data[imageIndex + 1] = 0;
                //     data[imageIndex + 2] = 0;
                // }
                // else if (fillColour === "#FFFFFF00")
                // {
                //     data[imageIndex] = 255;
                //     data[imageIndex + 1] = 255;
                //     data[imageIndex + 2] = 255;
                //     data[imageIndex + 3] = 0;
                // }
            }
        }
        ctxt.putImageData(imageData, 0, 0);
        console.log(canvasElement.toDataURL('image/png'));
    },
    drawBoundary16x16()
    {
        for (let i = 0 as GU; i < 17; i++)
        {
            let columnCell =  <RectCell>paintGrid.cellAt(16 as GU, i);
            columnCell.fillColour = "red";
            let rowCell = <RectCell>paintGrid.cellAt(i, 16 as GU);
            rowCell.fillColour = "red"
        }
    },
    lastGeneratedId: 0,
    generateId()
    {
        let canvasElement: HTMLCanvasElement = this.makeIconCanvas(16, 16);
        let ctxt = canvasElement.getContext('2d');
        let imageData = ctxt.getImageData(0, 0 , 16, 16);
        let data = imageData.data
        let colourOptions = ['white', 'black', 'red', 'blue', 'green', 'yellow']
        let colourCodes = Array<[r: number, g: number, b: number, a: number]>(colourOptions.length);
        for (let i = 0; i < colourOptions.length; i++)
        {
            colourCodes[i] = hexToRGBA(colourNameToHex(colourOptions[i]))
        }
        this.lastGeneratedId += 1;
        let imageId = "generated" + this.lastGeneratedId;
        let existingSubgrid = getSubgridById(imageId)
        while (existingSubgrid)
        {
            this.lastGeneratedId += 1;
            imageId = "generated" + this.lastGeneratedId
            existingSubgrid = getSubgridById(imageId);
        }
        if (this.lastId > 1000)
        {
            console.warn("The dodgy id generation done by generateId has outgrown its usefulness, it will start repeating soon")
        }
        let currentId = this.lastGeneratedId;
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
}
