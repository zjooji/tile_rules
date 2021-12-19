//# sourceMappingURL=icons.js.map
import {activeGrid, mainSubgrid} from './tile_rules';
import {RectCell} from './cells/RectCell';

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
    pencil: [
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
        for (let y = 0; y < iconArray.length; y++) {
            for (let x = 0; x < iconArray[y].length; x++) {
                (mainSubgrid.cellAt(activeGrid, x, y) as RectCell).fillColour = iconArray[x][y];
            }
        }
    },
    loadImage(imageElement: HTMLImageElement) {
        let canvasElement = this.makeIconCanvas();
        let ctxt: CanvasRenderingContext2D = canvasElement.getContext('2d');
        ctxt.drawImage(imageElement, 0, 0);
        let imageData: ImageData = ctxt.getImageData(0, 0, imageElement.width, imageElement.height);
        let data = imageData.data;
        for (let x = 0; x < imageElement.width; x++) {
            for (let y = 0; y < imageElement.height; y++) {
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
                (mainSubgrid.cellAt(activeGrid, x, y) as RectCell).fillColour = fillColour;
            }
        }
        ctxt.putImageData(imageData, 0, 0);
    },
    save(width: number = 16, height: number = 16) {
        var grid = [];
        for (var i = 0; i < width; i++) {
            for (var j = 0; j < height; j++) {
                if (j === 0) {
                    grid[i] = [];
                }
                grid[i][j] = (mainSubgrid.cellAt(activeGrid, i, j) as RectCell).fillColour;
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
        for (let x = 0; x < width; x++) {
            for (let y = 0; y < height; y++) {
                let fillColour = (mainSubgrid.cellAt(activeGrid, x, y) as RectCell).fillColour;
                let imageIndex = x * 4 + y * 16 * 4;
                data[imageIndex] = 255;
                data[imageIndex + 1] = 255;
                data[imageIndex + 2] = 255;
                data[imageIndex + 3] = 255;
                if (fillColour === 'red') {
                    data[imageIndex + 1] = 0;
                    data[imageIndex + 2] = 0;
                }
                else if (fillColour === 'black') {
                    data[imageIndex] = 0;
                    data[imageIndex + 1] = 0;
                    data[imageIndex + 2] = 0;
                }
                else if (fillColour === "#FFFFFF00")
                {
                    data[imageIndex] = 255;
                    data[imageIndex + 1] = 255;
                    data[imageIndex + 2] = 255;
                    data[imageIndex + 3] = 0;
                }
            }
        }
        ctxt.putImageData(imageData, 0, 0);
        console.log(canvasElement.toDataURL('image/png'));
    },
    drawBoundary16x16()
    {
        for (let i = 0; i < 17; i++)
        {
            let columnCell =  <RectCell>mainSubgrid.cellAt(activeGrid, 16, i);
            columnCell.fillColour = "red";
            let rowCell = <RectCell>mainSubgrid.cellAt(activeGrid, i, 16);
            rowCell.fillColour = "red"
        }
    }
}

