import { Cell } from "../cell/Cell";
import { CellRectBoundary } from "../CellRectBoundary";
import { IconCell } from "../cell/IconCell";
import { COLOR_GREY, GRID_HEIGHT, GRID_WIDTH, GU, WILDCARD_CELL } from "../common";
import { GridModifer } from "../engine/GridModifier";
import { MatchResult } from "../engine/MatchResult";
import { Grid } from "./Grid";
import { Subgrid } from "./Subgrid";
import { GridCell, MatchIterator, verticalGridCellIterator } from "./utils";
import { RectCell } from "../cell/RectCell";

export const BINARY_ON_CELL = new RectCell(COLOR_GREY, "black")//new IconCell(COLOR_GREY, "tick");
export const BINARY_OFF_CELL = new RectCell(COLOR_GREY, "white")//new IconCell(COLOR_GREY, "cross");

function patternMatchInArea(patternIndex: number, area: CellRectBoundary): MatchIterator
{
    let offsetX = 0, offsetY = 0;
    return {
        next: function(): {value: MatchResult|undefined, done: boolean} {
            if (offsetX >= area.gu_cellsWide)
            {
                return {
                    value: undefined,
                    done: true
                }
            }
            let nextResult = {
                value: {
                    index: patternIndex,
                    gX: area.gu_x + offsetX as GU,
                    gY: area.gu_y + offsetY as GU
                },
                done: false
            }
            offsetY = (offsetY + 1) % area.gu_cellsHigh;
            if (offsetY === 0)
            {
                offsetX = offsetX + 1;
            }
            return nextResult;
        },
        expectedMatches: function(): number {
            return area.gu_cellsWide * area.gu_cellsHigh
        },
        matchesAllCells: true
    }
}

function patternMatchNone(): MatchIterator
{
    return {
        next: function(): {value: any, done: boolean} {
            return {
                value: undefined,
                done: true
            }
        },
        expectedMatches: function(): number {
            return 0;
        }
    }
}

enum BinaryMatchType
{
    NO_MATCH = 1,
    MATCH_ON = 2,
    MATCH_OFF = 3,
    MATCH_ALL = 4
}

export abstract class BinaryGrid implements Grid
{
    constructor(public id: string)
    {
    }

    abstract applyRules(gridModifiers: GridModifer[]): void

    abstract cancelStep(): void

    forEachInBox(boundingBox: CellRectBoundary, handler: (gu_x: GU, gu_y: GU, cell: Cell) => false | void): void
    {
        boundingBox.forEachGU((gX: GU, gY: GU) => handler(gX, gY, this.gridValue));
    }

    cellIterator(boundingBox: CellRectBoundary|null): Iterator<GridCell, GridCell|undefined> {
        return verticalGridCellIterator(this, boundingBox);
    }

    cellAt(gu_x: GU, gu_y: GU): Cell {
        return this.gridValue.clone();
    };

    abstract update(gu_x: number, gu_y: number, cell: Cell): void;

    abstract step(): void;

    abstract gridValue: Cell;

    private getBinaryMatchType(ruleSubgrid: Subgrid): BinaryMatchType
    {
        let matchType: BinaryMatchType | undefined = undefined;
        for (let xOffset = 0; xOffset < ruleSubgrid.boundary.gu_cellsWide; xOffset++)
        {
            for (let yOffset = 0; yOffset < ruleSubgrid.boundary.gu_cellsHigh; yOffset++)
            {
                let cell = ruleSubgrid.grid.cellAt(
                    ruleSubgrid.boundary.gu_x + xOffset as GU,
                    ruleSubgrid.boundary.gu_y + yOffset as GU)
                let thisMatch: BinaryMatchType;
                if (cell.contentEquals(BINARY_OFF_CELL))
                {
                    thisMatch = BinaryMatchType.MATCH_OFF
                }
                else if (cell.contentEquals(BINARY_ON_CELL))
                {
                    thisMatch = BinaryMatchType.MATCH_ON;
                }
                else if (cell.contentEquals(WILDCARD_CELL))
                {
                    thisMatch = BinaryMatchType.MATCH_ALL;
                }
                else
                {
                    return BinaryMatchType.NO_MATCH;
                }

                if (matchType == undefined || matchType === BinaryMatchType.MATCH_ALL)
                {
                    matchType = thisMatch;
                }
                else if (thisMatch !== matchType)
                {
                    return BinaryMatchType.NO_MATCH;
                }
            }
        }
        if (matchType === undefined)
        {
            matchType = BinaryMatchType.NO_MATCH
        }
        return matchType;
    }

    matches(ruleSubgrids: Subgrid[]): Array<() => MatchIterator>
    {
        let matchIterators: Array<() => MatchIterator> = Array<(() => MatchIterator)>(ruleSubgrids.length);
        for (let i = 0; i < ruleSubgrids.length; i++)
        {
            let ruleSubgrid = ruleSubgrids[i]
            let matchType = this.getBinaryMatchType(ruleSubgrid);
            if (this.gridValue !== BINARY_ON_CELL && this.gridValue !== BINARY_OFF_CELL)
            {
                throw "BinaryGrid should only return BINARY_ON_VALUE or BINARY_OFF_VALUE from gridValue"
            }
            if (matchType === BinaryMatchType.MATCH_ALL ||
                (matchType === BinaryMatchType.MATCH_ON && this.gridValue === BINARY_ON_CELL) ||
                (matchType === BinaryMatchType.MATCH_OFF && this.gridValue === BINARY_OFF_CELL))
            {
                matchIterators[i] = () => patternMatchInArea(
                    i, new CellRectBoundary(
                            0 as GU, 0 as GU,
                            GRID_WIDTH as GU,
                            GRID_HEIGHT as GU)
                );
            }
            else
            {
                matchIterators[i] = patternMatchNone
            }
        }
        return matchIterators;
    }

    abstract serialize(): string|null;

    abstract transform_to_serialized_state(serializedData: string): void;

}
