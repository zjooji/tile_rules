import { CellRectBoundary } from "../CellRectBoundary";
import { COLOR_GREY, GU } from "../constants";
import { DEFAULT_GRID_DIMENSIONS, InteractionOptions } from "../common";
import { FuncCell } from "../cell/FuncCell";
import { GridModifer } from "../engine/GridModifier";
import { MatchResult } from "../engine/MatchResult";
import { Grid } from "./Grid";
import { GridCell, MatchIterator, verticalGridCellIterator } from "./utils";
import { MatchComparer, MatchDefinition } from "../engine/MatchDefinition";
import { MouseDownOwner } from "../MouseDownOwner";

export const BINARY_ON_CELL = FuncCell.forFilledCell(COLOR_GREY, "black")//FuncCell.forImageCell(COLOR_GREY, "tick");
export const BINARY_OFF_CELL = FuncCell.forFilledCell(COLOR_GREY, "white")//FuncCell.forImageCell(COLOR_GREY, "cross");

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

    onMouseDown(gu_x: GU, gu_y: GU): MouseDownOwner {
        return null;
    }

    getValidInteractions(gu: GU, gu_y: GU): InteractionOptions {
        return InteractionOptions.None;
    }


    abstract applyRules(gridModifiers: GridModifer[]): void

    abstract cancelStep(): void

    forEachInBox(boundingBox: CellRectBoundary, handler: (gu_x: GU, gu_y: GU, cell: FuncCell) => false | void): void
    {
        boundingBox.forEachGU((gX: GU, gY: GU) => handler(gX, gY, this.gridValue));
    }

    cellIterator(boundingBox: CellRectBoundary|null): Iterator<GridCell, GridCell|undefined> {
        return verticalGridCellIterator(this, boundingBox);
    }

    cellAt(gu_x: GU, gu_y: GU): FuncCell {
        return this.gridValue;
    };

    abstract update(gu_x: number, gu_y: number, cell: FuncCell): void;

    abstract step(): void;

    abstract gridValue: FuncCell;

    private getBinaryMatchType(matchDefinition: MatchDefinition): BinaryMatchType
    {
        let matchType: BinaryMatchType | undefined = undefined;
        matchDefinition.forEach((i: GU, j: GU, compareTo: MatchComparer) => {
            let thisMatch: BinaryMatchType;
            let matchesOffCell = compareTo(BINARY_OFF_CELL)
            let matchesOnCell = compareTo(BINARY_ON_CELL)
            if (matchesOffCell && ! matchesOnCell)
            {
                thisMatch = BinaryMatchType.MATCH_OFF
            }
            else if (! matchesOffCell && matchesOnCell)
            {
                thisMatch = BinaryMatchType.MATCH_ON;
            }
            else if (matchesOffCell && matchesOnCell)
            {
                thisMatch = BinaryMatchType.MATCH_ALL;
            }
            else
            {
                thisMatch = BinaryMatchType.NO_MATCH
                return false;
            }

            if (matchType === undefined || matchType === BinaryMatchType.MATCH_ALL)
            {
                matchType = thisMatch;
            }
            else if (thisMatch !== matchType)
            {
                thisMatch = BinaryMatchType.NO_MATCH
                return false;
            }
        })
        if (matchType === undefined)
        {
            matchType = BinaryMatchType.NO_MATCH
        }

        if (matchDefinition.inverseMatch)
        {
            if (matchType === BinaryMatchType.NO_MATCH)
            {
                matchType = BinaryMatchType.MATCH_ALL;
            }
            else if (matchType === BinaryMatchType.MATCH_ON)
            {
                matchType = BinaryMatchType.MATCH_OFF
            }
            else if (matchType === BinaryMatchType.MATCH_OFF)
            {
                matchType = BinaryMatchType.MATCH_ON;
            }
            else if (matchType == BinaryMatchType.MATCH_ALL)
            {
                matchType = BinaryMatchType.NO_MATCH;
            }
        }
        return matchType;
    }

    matches(matchDefinitions: MatchDefinition[]): Array<() => MatchIterator>
    {
        let matchIterators: Array<() => MatchIterator> = Array<(() => MatchIterator)>(matchDefinitions.length);
        for (let i = 0; i < matchDefinitions.length; i++)
        {
            let matchDefinition = matchDefinitions[i]
            let matchType = this.getBinaryMatchType(matchDefinition);
            if (this.gridValue !== BINARY_ON_CELL && this.gridValue !== BINARY_OFF_CELL)
            {
                throw "BinaryGrid should only return BINARY_ON_VALUE or BINARY_OFF_VALUE from gridValue"
            }
            if (matchType === BinaryMatchType.MATCH_ALL ||
                (matchType === BinaryMatchType.MATCH_ON && this.gridValue === BINARY_ON_CELL) ||
                (matchType === BinaryMatchType.MATCH_OFF && this.gridValue === BINARY_OFF_CELL))
            {
                matchIterators[i] = () => patternMatchInArea(i, DEFAULT_GRID_DIMENSIONS);
            }
            else
            {
                matchIterators[i] = patternMatchNone
            }
        }
        return matchIterators;
    }

    gridDimensions(): CellRectBoundary {
        return DEFAULT_GRID_DIMENSIONS;
    }

    abstract toJson(): { id: string, className: string, state: any } | null;

    abstract loadStateFromJson(version: number, jsonData: any): void;

}
