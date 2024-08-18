//# sourceMappingURL=icons.js.map
import { FuncCell } from './cell/FuncCell';
import { COLOR_GREY, GU } from './constants';
import { paintGrid } from './grid/EditorGrid';
import { colourNameToHex, hexToRGBA, createOrGetIconCanvas } from './grid/utils';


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
    rulesList: [["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","black","black","black","white","white","white","white","white","white","black","black","black","white","white"],["white","white","black","white","black","white","white","white","white","white","white","black","white","black","white","white"],["white","white","black","black","black","white","white","white","white","white","white","black","black","black","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","black","white","white","white","white","white","white","white","white","black","white","white","white"],["white","white","white","black","white","white","white","white","white","white","white","white","black","white","white","white"],["white","white","black","black","black","white","white","white","white","white","white","black","black","black","white","white"],["white","white","white","black","white","white","white","white","white","white","white","white","black","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","black","black","black","white","black","black","black","white","white","black","black","black","white","white"],["white","white","black","white","black","white","black","white","black","white","white","black","white","black","white","white"],["white","white","black","black","black","white","black","black","black","white","white","black","black","black","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]],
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
    scrollVerticalEmpty: [["#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC"]],
    scrollVerticalBar: [["#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC"],["black","black","black","black","black","black","black","black","black","black","black","black","black","black","black","black"],["black","black","black","black","black","black","black","black","black","black","black","black","black","black","black","black"],["black","black","black","black","black","black","black","black","black","black","black","black","black","black","black","black"],["black","black","black","black","black","black","black","black","black","black","black","black","black","black","black","black"],["black","black","black","black","black","black","black","black","black","black","black","black","black","black","black","black"],["black","black","black","black","black","black","black","black","black","black","black","black","black","black","black","black"],["black","black","black","black","black","black","black","black","black","black","black","black","black","black","black","black"],["black","black","black","black","black","black","black","black","black","black","black","black","black","black","black","black"],["black","black","black","black","black","black","black","black","black","black","black","black","black","black","black","black"],["black","black","black","black","black","black","black","black","black","black","black","black","black","black","black","black"],["black","black","black","black","black","black","black","black","black","black","black","black","black","black","black","black"],["black","black","black","black","black","black","black","black","black","black","black","black","black","black","black","black"],["#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC","#CCCCCC"]],
    scrollHorizontalEmpty: [["#CCCCCC","#CCCCCC","white","white","white","white","white","white","white","white","white","white","white","white","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","white","white","white","white","white","white","white","white","white","white","white","white","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","white","white","white","white","white","white","white","white","white","white","white","white","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","white","white","white","white","white","white","white","white","white","white","white","white","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","white","white","white","white","white","white","white","white","white","white","white","white","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","white","white","white","white","white","white","white","white","white","white","white","white","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","white","white","white","white","white","white","white","white","white","white","white","white","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","white","white","white","white","white","white","white","white","white","white","white","white","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","white","white","white","white","white","white","white","white","white","white","white","white","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","white","white","white","white","white","white","white","white","white","white","white","white","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","white","white","white","white","white","white","white","white","white","white","white","white","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","white","white","white","white","white","white","white","white","white","white","white","white","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","white","white","white","white","white","white","white","white","white","white","white","white","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","white","white","white","white","white","white","white","white","white","white","white","white","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","white","white","white","white","white","white","white","white","white","white","white","white","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","white","white","white","white","white","white","white","white","white","white","white","white","#CCCCCC","#CCCCCC"]],
    scrollHorizontalBar: [["#CCCCCC","#CCCCCC","black","black","black","black","black","black","black","black","black","black","black","black","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","black","black","black","black","black","black","black","black","black","black","black","black","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","black","black","black","black","black","black","black","black","black","black","black","black","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","black","black","black","black","black","black","black","black","black","black","black","black","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","black","black","black","black","black","black","black","black","black","black","black","black","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","black","black","black","black","black","black","black","black","black","black","black","black","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","black","black","black","black","black","black","black","black","black","black","black","black","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","black","black","black","black","black","black","black","black","black","black","black","black","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","black","black","black","black","black","black","black","black","black","black","black","black","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","black","black","black","black","black","black","black","black","black","black","black","black","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","black","black","black","black","black","black","black","black","black","black","black","black","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","black","black","black","black","black","black","black","black","black","black","black","black","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","black","black","black","black","black","black","black","black","black","black","black","black","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","black","black","black","black","black","black","black","black","black","black","black","black","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","black","black","black","black","black","black","black","black","black","black","black","black","#CCCCCC","#CCCCCC"],["#CCCCCC","#CCCCCC","black","black","black","black","black","black","black","black","black","black","black","black","#CCCCCC","#CCCCCC"]],
    dropper: [["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","black","black","black","white","white"],["white","white","white","white","white","white","white","white","white","white","black","black","white","black","black","white"],["white","white","white","white","white","white","white","white","white","black","black","white","white","white","black","white"],["white","white","white","white","white","white","white","white","black","black","white","white","white","black","black","white"],["white","white","white","black","black","white","white","black","black","white","white","white","black","black","white","white"],["white","white","white","black","black","black","black","black","white","white","white","black","black","white","white","white"],["white","white","white","black","red","black","black","white","white","white","black","black","white","white","white","white"],["white","white","white","black","red","red","black","black","white","black","black","white","white","white","white","white"],["white","white","black","black","red","red","red","black","black","black","white","white","white","white","white","white"],["white","white","black","red","red","red","red","red","black","black","white","white","white","white","white","white"],["white","black","black","red","red","red","red","red","red","black","black","white","white","white","white","white"],["white","black","red","red","red","red","black","black","black","black","black","white","white","white","white","white"],["white","black","red","red","black","black","black","white","white","white","white","white","white","white","white","white"],["white","black","black","black","black","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]],
    load(iconArray: string[][]) {
        for (let x: GU = 0 as GU; x < iconArray.length; x++) {
            for (let y: GU = 0 as GU; y < iconArray[x].length; y++) {
                let newCellValue = FuncCell.forFilledCell(
                    (paintGrid.cellAt(x, y) as any).borderColour || COLOR_GREY,
                    iconArray[x][y]);
                paintGrid.update(x, y, newCellValue)
            }
        }
    },
    loadImage(imageElement: HTMLImageElement) {
        let canvasElement = createOrGetIconCanvas();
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
                let newCellValue = FuncCell.forFilledCell(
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

                grid[i][j] = paintGrid.cellAt(i, j).toJson().state.fillColour;
            }
        }
        var json_div = document.createElement('div');
        json_div.innerText = JSON.stringify(grid);
        document.querySelector('body').prepend(json_div);
    },
    saveImage(width: number = 16, height: number = 16) {
        let canvasElement: HTMLCanvasElement = createOrGetIconCanvas(width, height);
        let ctxt = canvasElement.getContext('2d');
        let imageData = ctxt.getImageData(0, 0 , width, height);
        let data = imageData.data
        for (let x = 0 as GU; x < width; x++) {
            for (let y = 0 as GU; y < height; y++) {
                let fillColour = paintGrid.cellAt(x, y).toJson().state.fillColour;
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
            paintGrid.update(16 as GU, i, FuncCell.forFilledCell(COLOR_GREY, "red"));
            paintGrid.update(i, 16 as GU, FuncCell.forFilledCell(COLOR_GREY, "red"))
        }
    }
}
