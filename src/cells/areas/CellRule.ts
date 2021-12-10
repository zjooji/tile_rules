"use strict"

import { BoxSize, createGrid, COLOR_GREY, GridMouseEvent } from "../../common";
import { Cell } from "../Cell";
import { IconCell } from "../IconCell";
import { RectCell } from "../RectCell";
import { CellFlexContainer, CellFlexDirection } from "./CellFlexContainer";
import { Subgrid } from "./SubGrid";

export class CellRule extends CellFlexContainer
{

    preResizeGrid: Cell[][] | undefined = undefined;
    resizing: boolean = false;


    constructor(
        public gridWidth: number,
        public gridHeight: number,
        subgridListener: (subgrid: Subgrid) => void | undefined = undefined)
    {
        super(CellFlexDirection.Row, subgridListener);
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

    mouseup(gmEvent: GridMouseEvent)
    {
        if (this.resizing)
        {
            this.resizing = false;
            this.preResizeGrid = undefined;
        }
    }
    
    mousedown(gmEvent: GridMouseEvent)
    {
        if ( gmEvent.cOffsetY === this.bottomBorder && gmEvent.cOffsetX === this.farBorder)
        {
            this.resizing = true
            this.preResizeGrid = createGrid(this.gridWidth, this.gridHeight, (gX: number, gY: number) => {
                let x = gmEvent.cOriginX + gX;
                let y = gmEvent.cOriginY + gY;
                return gmEvent.grid[x][y].clone();
            });
        }
    }

    mousemove(gmEvent: GridMouseEvent)
    {
        if (this.resizing)
        {
            // Note: the substition for 5 here is to make sure the rule grid is at least 3 squares wide to leave room
            //       for the border on both sides and the dots on both sides and 1 for the rule itself
            this.gridWidth = this.gridWidth - ( (gmEvent.cOffsetX < 5 ? 5: gmEvent.cOffsetX) - this.farBorder);
            this.gridHeight = this.gridHeight - ( (gmEvent.cOffsetY < 5 ? 5: gmEvent.cOffsetY) - this.bottomBorder);
        }
    }

    updateGrid(grid: Cell[][], cellX: number, cellY: number): BoxSize
    {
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
                    //PERF - There's likely a much smarter way to manage how we clone this data
                    newRuleColumns.addElement(this.preResizeGrid[x][y].clone());
                }
                else
                {
                    newRuleColumns.addElement(new RectCell("green", "white"))
                }
            }
            this.addElement(newRuleColumns);
        }
        return super.updateGrid(grid, cellX, cellY);
    }
}