import { Cell } from "../cell/Cell";
import { CellRectBoundary } from "../CellRectBoundary";
import { DEFAULT_CELL, ACTIVE_CELL, findMatches, GridCoordinate, GridMouseEvent, GRID_HEIGHT, GRID_WIDTH, GU, WILDCARD_CELL } from "../common";
import { GridModifer } from "../engine/GridModifier";
import { MatchResult } from "../engine/MatchResult";
import { Grid } from "./Grid";
import { Subgrid } from "./Subgrid";
import { getEditorGridCoordinate, editorGrid } from "../tile_rules";
import { GridCell, MatchIterator, matchResultArrayIterator, verticalGridCellIterator, wrapIteratorSource } from "./utils";
import { MatchComparer, MatchDefinition } from "../engine/MatchDefinition";

let next: () => MatchResult|undefined;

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
            this.currentPosition = getEditorGridCoordinate(mouseEvent);
        }
        document.addEventListener("mousemove", this.mouseMoveHandler);
    }

    cellIterator(boundingBox: CellRectBoundary): Iterator<GridCell, GridCell, undefined> {
        return verticalGridCellIterator(this, boundingBox);
    }

    public static getInstance(): MouseMoveGrid
    {
        if (! MouseMoveGrid.instance)
        {
            MouseMoveGrid.instance = new MouseMoveGrid()
        }
        return MouseMoveGrid.instance;
    }

    matches(matchDefinitions: MatchDefinition[]): (() => MatchIterator)[] {
        let matches: MatchResult[] = [];
        let matchIterators: (() => MatchIterator)[] = Array(matchDefinitions.length);
        // PERF: Might be worth it to record rules
        //       that are known to match only a single
        //       black square to save on checking this
        //       everytime
        let matchLocations = Array<MatchResult>()
        for (let i = 0; i < matchDefinitions.length; i++)
        {
            matchLocations[i] = undefined;
            let matchDefinition = matchDefinitions[i];
            //  Note this method doesn't properly handle
            //  matching of all white cells or wilcards
            //  will need to adjust the approach here
            let mouseOnlyPoint: GridCoordinate = undefined
            let bgOnlyCount = 0
            let bothCount = 0
            let matchesPossible = true;
            matchDefinition.forEach((gX: GU, gY: GU, compareTo: MatchComparer) => {
                let matchesActive = compareTo(ACTIVE_CELL);
                let matchesDefault = compareTo(DEFAULT_CELL);
                if (matchDefinition.inverseMatch)
                {
                    let swapTemp = matchesActive;
                    matchesActive = matchesDefault;
                    matchesDefault = swapTemp
                }

                if (matchesActive && ! matchesDefault)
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
                else if (! matchesActive && matchesDefault)
                {
                    bgOnlyCount += 1;
                }
                else if (matchesActive && matchesDefault)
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
                if (mouseOnlyPoint !== undefined && this.currentPosition)
                {
                    matchIterators[i] = matchResultArrayIterator([{
                                index: i,
                                gX: (this.currentPosition.gX - mouseOnlyPoint.gX) as GU,
                                gY: (this.currentPosition.gY - mouseOnlyPoint.gY) as GU
                        }]);
                }
                else if (mouseOnlyPoint === undefined)
                {
                    let applyBoundary = new CellRectBoundary(0 as GU, 0 as GU, editorGrid.gu_width, editorGrid.gu_height);
                    matchIterators[i] = findMatches(this, [matchDefinition], applyBoundary, undefined)[0]
                }
            }

            if (matchIterators[i] === undefined)
            {
                matchIterators[i] = matchResultArrayIterator([]);
            }
            // HACK: make the output of matches align
            //       with the placement of the canvas for now
            matchIterators[i] = wrapIteratorSource(matchIterators[i], (matchResult) => {
                matchResult.gY = matchResult.gY - 3 as GU;
                matchResult.gX = matchResult.gX - 1 as GU;
                return matchResult;
            });
        }
        return matchIterators;
    }

    applyRules(gridModifiers: GridModifer[]): void {
        if (gridModifiers.length > 0)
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
        let backgroundCell = DEFAULT_CELL;
        let foregroundCell = ACTIVE_CELL;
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
            return ACTIVE_CELL.clone()
        }
        else
        {
            return DEFAULT_CELL.clone()
        }
    }

    update(gX: GU, gY: GU, cell: Cell): void {
        throw new Error("Unable to update MouseMoveGrid");
    }

    step(): void {
        this.lastStepPosition = this.currentPosition
    }

    toJson(): { id: string, className: string, state: any; } | null {
        return null;
    }

    loadStateFromJson(version: number, jsonData: any): void {
        throw "MouseMoveGrid does not support loadStateFromJson"
    }
}