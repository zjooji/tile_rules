import { Cell } from "../cell/Cell";
import { CellRectBoundary } from "../CellRectBoundary";
import { COLOR_GREY, GridCoordinate, GridMouseEvent, GRID_HEIGHT, GRID_WIDTH, GU, WILDCARD_CELL } from "../common";
import { GridModifer } from "../engine/GridModifier";
import { MatchResult } from "../engine/MatchResult";
import { Grid } from "./Grid";
import { Subgrid } from "./Subgrid";
import { getScreenGridCoordinate, screenGrid } from "../tile_rules";
import { RectCell } from "../cell/RectCell";

const BG_CELL: Cell = <Cell>new RectCell(COLOR_GREY, "white");
const MOUSE_CELL: Cell = <Cell>new RectCell(COLOR_GREY, "black");

export class MouseMoveGrid implements Grid
{

    static instance?: MouseMoveGrid;

    mouseMoveHandler: (mouseEvent: MouseEvent) => void
    lastStepPosition: GridCoordinate;
    currentPosition: GridCoordinate;
    readonly id = 'mouseMove';

    private constructor()
    {
        this.mouseMoveHandler = (mouseEvent: MouseEvent) => {
            this.currentPosition = getScreenGridCoordinate(mouseEvent);
        }
        document.addEventListener("mousemove", this.mouseMoveHandler);
    }

    public static getInstance(): MouseMoveGrid
    {
        if (! MouseMoveGrid.instance)
        {
            MouseMoveGrid.instance = new MouseMoveGrid()
        }
        return MouseMoveGrid.instance;
    }

    matches(ruleSubgrids: Subgrid[]): MatchResult[] {
        let matches: MatchResult[] = [];
        // PERF: Might be worth it to record rules
        //       that are known to match only a single
        //       black square to save on checking this
        //       everytime
        let matchLocations = Array<MatchResult>()
        for (let i = 0; i < ruleSubgrids.length; i++)
        {
            matchLocations[i] = undefined;
            let ruleSubgrid = ruleSubgrids[i];
            //  Note this method doesn't properly handle
            //  matching of all white cells or wilcards
            //  will need to adjust the approach here
            let mouseOnlyPoint: GridCoordinate = undefined
            let bgOnlyCount = 0
            let bothCount = 0
            let matchesPossible = true;
            ruleSubgrid.grid.forEachInBox(ruleSubgrid.boundary, (gX: GU, gY: GU, cell: Cell) => {
                if (cell.contentEquals(MOUSE_CELL))
                {
                    if (mouseOnlyPoint === undefined)
                    {
                        mouseOnlyPoint = {gX: gX, gY: gY}
                    }
                    else
                    {
                        matchesPossible = false;
                        return false;
                    }
                }
                else if (cell.contentEquals(BG_CELL))
                {
                    bgOnlyCount += 1;
                }
                else if (cell.contentEquals(WILDCARD_CELL))
                {
                    bothCount += 1;
                }
                else
                {
                    matchesPossible = false;
                    return false;
                }
            });
            if (matchesPossible)
            {
                if (mouseOnlyPoint !== undefined)
                {
                    matches.push({index: i, gX: mouseOnlyPoint.gX, gY:  mouseOnlyPoint.gY});
                }
                else
                {
                    throw new Error("Matches for MouseMoveGrid other than 1 black not implemented yet")
                }
            }
            return matches;
        }
    }
    applyRules(ruleSubgrids: GridModifer[]): void {
        if (ruleSubgrids.length > 0)
        {
            throw new Error("Unable to update MouseMoveGrid");
        }
    }

    cancelStep(): void {
    }

    forEachInBox(boundingBox: CellRectBoundary, handler: (gX: GU, gY: GU, cell: Cell) => false | void): void {
        let gu_x = boundingBox ? boundingBox.gu_x: 0 as GU,
            gu_y = boundingBox ? boundingBox.gu_y: 0 as GU,
            cellsWide = boundingBox ? boundingBox.gu_cellsWide: GRID_WIDTH,
            cellsHigh = boundingBox ? boundingBox.gu_cellsHigh: GRID_HEIGHT;
        let backgroundCell = new RectCell();
        let foregroundCell = new RectCell(COLOR_GREY, "black");
        for (let gX = gu_x; gX < gu_x + cellsWide; gX++)
        {
            for (let gY = gu_y; gY < gu_y + cellsHigh; gY++)
            {
                if (this.currentPosition &&
                    gX === this.currentPosition.gX &&
                    gY === this.currentPosition.gY)
                {
                    handler((gX - gu_x) as GU, (gY - gu_y) as GU, foregroundCell);
                }
                else
                {
                    handler((gX - gu_x) as GU, (gY - gu_y) as GU, backgroundCell);
                }
            }
        }
    }

    cellAt(gX: GU, gY: GU): Cell {
        if (gX === this.currentPosition.gX && gY === this.currentPosition.gY)
        {
            return MOUSE_CELL.clone()
        }
        else
        {
            return BG_CELL.clone()
        }
    }
    update(gX: GU, gY: GU, cell: Cell): void {
        throw new Error("Unable to update MouseMoveGrid");
    }

    step(): void {
        this.lastStepPosition = this.currentPosition
    }
    
}