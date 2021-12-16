"use strict"

import { createGrid, COLOR_GREY, GridMouseEvent } from "../../common";
import { domCanvas, activeGrid, activeLayoutLookup } from "../../tile_rules";
import { Cell, AreaLayout, IUpdateGrid } from "../Cell";
import { IconCell } from "../IconCell";
import { RectCell } from "../RectCell";
import { CellArea } from "./CellArea";
import { CellFlexContainer, CellFlexDirection } from "./CellFlexContainer";
import { Subgrid } from "./SubGrid";

let mousemoveHandler:  ((event: MouseEvent) => void) | undefined = undefined;
let mouseupHandler: ((event: MouseEvent) => void) | undefined = undefined;

type MouseDownStatus = 'painting' | 'resizing' | 'na';

function paintCell(e: MouseEvent, subgrid: Subgrid)
{
    let canvasPx = e.x - domCanvas.getBoundingClientRect().x;
    let canvasPy = e.y - domCanvas.getBoundingClientRect().y;
    let mouseMappings = activeLayoutLookup["mouseMappings"].layoutSubgrid;
    let toolOptions = activeLayoutLookup["toolOptions"].layoutSubgrid;
    let drawType: 'fillColour' | 'borderColour' = 'fillColour';
    if (mouseMappings.cellAt(activeGrid, 0, 0).contentEquals(toolOptions.cellAt(activeGrid, 0, 0))) {
        drawType = 'fillColour';
    }
    else if (mouseMappings.cellAt(activeGrid, 0, 0).contentEquals(toolOptions.cellAt(activeGrid, 1, 0))) {
        drawType = 'borderColour'
    }
    else {
        throw "I dunno this tool"
    }
    let subgridDown = subgrid.matchingCell(activeGrid, canvasPx, canvasPy);
    let pressedButton = (
        e.buttons === 1 ? 1:
        e.buttons === 2 ? 3:
        e.buttons === 4 ? 2:
        null
    );
    if (subgridDown) {
        let buttonColour: RectCell = mouseMappings.cellAt(activeGrid, pressedButton, 0) as RectCell;
        (subgridDown as RectCell)[drawType] = buttonColour.fillColour;
        return;
    }
}

export class CellRuleCanvas extends CellArea implements IUpdateGrid
{

    preResizeGrid: Cell[][] | undefined = undefined;
    mouseDownStatus: MouseDownStatus = 'na';


    constructor(
        public gridWidth: number,
        public gridHeight: number,
        public name: string | undefined = undefined)
    {
        super(name);
    }

    get nearBorder() { return 0; };
    get farBorder() { return this.gridWidth - 1; };
    get nearDots() { return 1; };
    get farDots() { return this.gridWidth - 2; };
    get topBorder() { return 0; };
    get bottomBorder() { return this.gridHeight - 1; };
    get topDots() { return 1; };
    get bottomDots() { return this.gridHeight - 2; };
    get nearData() { return 2; };
    get farData() { return this.gridWidth - 3; };
    get topData() { return 2; };
    get bottomData() { return this.gridHeight - 3; };

    private static readonly CELL_ID: RectCell = new RectCell(COLOR_GREY, "yellow");
    private static readonly CELL_EXPAND_ARROWS: IconCell = new IconCell(COLOR_GREY, document.querySelector('#expandArrows'), "cyan");
    private static readonly CELL_BORDER: RectCell = new RectCell(COLOR_GREY, "pink");
    private static readonly CELL_BSLASH_DOTS: IconCell = new IconCell("white", document.querySelector("#bSlashDots"));
    private static readonly CELL_FLSASH_DOTS: IconCell = new IconCell("white", document.querySelector("#fSlashDots"));
    private static readonly CELL_HORIZ_DOTS: IconCell = new IconCell("white", document.querySelector("#horizontalDots"));
    private static readonly CELL_VERT_DOTS: IconCell = new IconCell("white", document.querySelector("#verticalDots"));
    private static readonly CELL_BODY_DEFAULT: RectCell = new RectCell("green", "white");


    
    mousedown(gmEvent: GridMouseEvent)
    {
        if ( gmEvent.subgridOffsetGy === this.bottomBorder && gmEvent.subgridOffsetGx === this.farBorder)
        {
            this.mouseDownStatus = 'resizing';
            this.preResizeGrid = createGrid(this.gridWidth, this.gridHeight, (gX: number, gY: number) => {
                let x = gmEvent.subgrid.x + gX;
                let y = gmEvent.subgrid.y + gY;
                return gmEvent.grid[x][y].clone();
            });
        }
        else if (gmEvent.subgridOffsetGx >= this.nearData && gmEvent.subgridOffsetGx <= this.farData &&
                 gmEvent.subgridOffsetGy >= this.topData && gmEvent.subgridOffsetGy <= this.bottomData)
        {
            this.mouseDownStatus = 'painting';

            paintCell(gmEvent.domEvent, gmEvent.subgrid)
        }

        if (mouseupHandler)
        {
            throw "registering multiple mouseup handlers currently unsupported";
        }
        mouseupHandler = (event: MouseEvent) => {
            this.mouseup(event);
        };
        document.addEventListener("mouseup", mouseupHandler);
        if (mousemoveHandler)
        {
            throw "registering multiple mousemove handlers currently unsupported"
        }
        mousemoveHandler = (event: MouseEvent) => {
            this.mousemove(event, gmEvent.subgrid)
        }
        domCanvas.addEventListener("mousemove", mousemoveHandler);
    }

    mouseup(e: MouseEvent)
    {
        console.log("mouseup called", e)
        this.mouseDownStatus = null;
        if (this.mouseDownStatus === 'resizing')
        {
            this.preResizeGrid = undefined;
        }
        document.removeEventListener("mouseup", mouseupHandler);
        mouseupHandler = undefined;
        domCanvas.removeEventListener("mousemove", mousemoveHandler)
        mousemoveHandler = undefined;
    }

    mousemove(e: MouseEvent, subgrid: Subgrid)
    {
        if (this.mouseDownStatus !== 'na')
        {
            let canvasPx = e.x - domCanvas.getBoundingClientRect().x;
            let canvasPy = e.y - domCanvas.getBoundingClientRect().y;
            let offsetGx = subgrid.gOffsetX(canvasPx);
            let offsetGy = subgrid.gOffsetY(canvasPy);
            if (this.mouseDownStatus === 'resizing')
            {
                // Note: the substition for 5 here is to make sure the rule grid is at least 3 squares wide to leave room
                //       for the border on both sides and the dots on both sides and 1 for the rule itself
                this.gridWidth = this.gridWidth + ( (offsetGx < 4 ? 4: offsetGx) - this.farBorder);
                this.gridHeight = this.gridHeight + ( (offsetGy < 4 ? 4: offsetGy) - this.bottomBorder);
            }
            else if (this.mouseDownStatus === 'painting')
            {
                paintCell(e, subgrid);
            }
            else
            {
                throw "Unexpected mouseDownStatus encountered " + this.mouseDownStatus;
            }
        }
    }

    // TODO: PERF, I'm using object creation here to assign values rather than reusing objects as an experiment
    //       measure the performance impact here and possibly revert to reusing objects instead?
    updateGrid(ro_priorGrid: readonly Cell[][], ro_priorLayoutLookup: {[index: string]: AreaLayout},
               grid: Cell[][], cellX: number, cellY: number,
               out_LayoutLookup: {[index: string]: AreaLayout}): Subgrid
    {
        let priorLayout = ro_priorLayoutLookup[this.name]
        let maxPriorDataX = -1;
        let maxPriorDataY = -1;
        if (priorLayout)
        {
            maxPriorDataX = priorLayout.layoutSubgrid.cellsWide - 3;
            maxPriorDataY = priorLayout.layoutSubgrid.cellsHigh - 3;
        }
        // The 4 is to account for the border size + the dots around the outside
        for (let y = 0; y < this.gridHeight; y++)
        {
            let newRuleColumns = new CellFlexContainer(CellFlexDirection.Column)
            for (let x = 0; x < this.gridWidth; x++)
            {
                let gridX = cellX + x;
                let gridY = cellY + y;

                if (y === this.topBorder && x === this.nearBorder)
                {
                    grid[gridX][gridY] = new RectCell(COLOR_GREY, "yellow");
                }
                else if (y === this.bottomBorder && x === this.farBorder)
                {
                    grid[gridX][gridY] = new IconCell(COLOR_GREY, document.querySelector('#expandArrows'), "cyan");
                }
                else if (x === this.nearBorder || x === this.farBorder || y === this.topBorder || y === this.bottomBorder)
                {
                    grid[gridX][gridY] = new RectCell(COLOR_GREY, "pink");
                }
                else if ((x === this.nearDots && y === this.topDots) || (x == this.farDots && y == this.bottomDots))
                {
                    grid[gridX][gridY] = new IconCell("white", document.querySelector("#bSlashDots"));
                }
                else if ((x === this.nearDots && y === this.bottomDots) || (x == this.farDots && y == this.topDots))
                {
                    grid[gridX][gridY] = new IconCell("white", document.querySelector("#fSlashDots"));
                }
                else if (x === this.nearDots || x === this.farDots)
                {
                    grid[gridX][gridY] = new IconCell("white", document.querySelector("#horizontalDots"));
                }
                else if (y === this.topDots || y === this.bottomDots)
                {
                    grid[gridX][gridY] = new IconCell("white", document.querySelector("#verticalDots"))
                }
                else if (x <= maxPriorDataX && y <= maxPriorDataY && priorLayout !== undefined)
                {
                    let priorX = priorLayout.layoutSubgrid.x + x;
                    let priorY = priorLayout.layoutSubgrid.y + y;
                    grid[gridX][gridY] = ro_priorGrid[priorX][priorY].clone();
                }
                else if (this.preResizeGrid !== undefined &&
                         // This -3 is meant to account for the border and dots so we are only dealing with the
                         // data portion of the preResizeGrid
                         x <= this.preResizeGrid.length - 3 &&
                         y <= this.preResizeGrid[x].length - 3)
                {
                    grid[gridX][gridY] = this.preResizeGrid[x][y].clone();
                }
                else
                {
                    grid[gridX][gridY] = new RectCell("green", "white");
                }
            }
        }
        let layoutSubgrid = new Subgrid(cellX, cellY, this.gridWidth, this.gridHeight);
        out_LayoutLookup[this.name] = new AreaLayout(this, layoutSubgrid)
        return layoutSubgrid
    }

    refreshElements()
    {
        // This is old code from when this was a flex container
        //   probably don't need it but just in case it's a good reference point
        /*
        this.elements = [];
        // The 4 is to account for the border size + the dots around the outside
        for (let y = 0; y < this.gridHeight; y++)
        {
            let newRuleColumns = new CellFlexContainer(CellFlexDirection.Column)
            for (let x = 0; x < this.gridWidth; x++)
            {
                if (y === this.topBorder && x === this.nearBorder)
                {
                    newRuleColumns.addElement(new RectCell(COLOR_GREY, "yellow"));
                }
                else if (y === this.bottomBorder && x === this.farBorder)
                {
                    newRuleColumns.addElement( new IconCell(COLOR_GREY, document.querySelector('#expandArrows'), "cyan"));
                }
                else if (x === this.nearBorder || x === this.farBorder || y === this.topBorder || y === this.bottomBorder)
                {
                    newRuleColumns.addElement(new RectCell(COLOR_GREY, "pink"));
                }
                else if ((x === this.nearDots && y === this.topDots) || (x == this.farDots && y == this.bottomDots))
                {
                    newRuleColumns.addElement(new IconCell("white", document.querySelector("#bSlashDots")))
                }
                else if ((x === this.nearDots && y === this.bottomDots) || (x == this.farDots && y == this.topDots))
                {
                    newRuleColumns.addElement(new IconCell("white", document.querySelector("#fSlashDots")))
                }
                else if (x === this.nearDots || x === this.farDots)
                {
                    newRuleColumns.addElement(new IconCell("white", document.querySelector("#horizontalDots")))
                }
                else if (y === this.topDots || y === this.bottomDots)
                {
                    newRuleColumns.addElement(new IconCell("white", document.querySelector("#verticalDots")))
                }
                else if (this.preResizeGrid !== undefined &&
                            // This -3 is meant to account for the border and dots so we are only dealing with the
                            // data portion of the preResizeGrid
                            x <= this.preResizeGrid.length - 3 &&
                            y <= this.preResizeGrid[x].length - 3)
                {
                    newRuleColumns.addElement(this.preResizeGrid[x][y]);
                }
                else
                {
                    newRuleColumns.addElement(new RectCell("green", "white"))
                }
            }
            this.addElement(newRuleColumns);
        }
        */
    }

    /*
    clone() {
        // This doesn't really work as it stands because the contents of the rule is lost
        // as the storage location for the rule details is the grid
        // I could put the info into the preResize grid but that seems abusive and 
        // I don't know we need to keep clone here anyway so just rolling with it for now
        return new CellRuleCanvas(this.gridWidth, this.gridHeight, this.name);
    }
    */
}