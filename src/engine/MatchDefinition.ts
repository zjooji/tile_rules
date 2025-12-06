import { GU } from "../constants"
import { FuncCell } from "../cell/FuncCell";
import { WILDCARD_CELL } from "../common";
import { Subgrid } from "../grid/Subgrid";
import { ResultType } from "../layout/CellRuleCanvas";

export type MatchComparer = (cellValue: FuncCell) => boolean

export class MatchDefinition
{
    definitionArray: MatchComparer[][];

    private constructor(public gu_cellsWide: GU,
                        public gu_cellsHigh: GU,
                        defaultEntry: (gX: GU, gY: GU) => MatchComparer,
                        public inverseMatch: boolean,
                        public resultType: ResultType)
    {
        this.definitionArray = MatchDefinition.createDefinitionArray(gu_cellsWide, gu_cellsHigh, defaultEntry)
    }

    private static createDefinitionArray(cellsWide: GU, cellsHigh: GU, defaultEntry: (gX: GU, gY: GU) => MatchComparer): MatchComparer[][] {
        var arr = new Array<Array<MatchComparer>>(cellsWide)
        for (let i = 0; i < arr.length; i++) {
            arr[i] = new Array<MatchComparer>(cellsHigh);
            for (let j = 0; j < cellsHigh; j++) {
                arr[i][j] = defaultEntry(i as GU, j as GU);
            }
        }
        return arr;
    }

    public forEach(handler: (gX: GU, gY: GU, compareTo: MatchComparer) => false | void): void {
        for (let i = 0; i < this.gu_cellsWide; i++) {
            for (let j = 0; j < this.gu_cellsHigh; j++) {
                let compareTo: MatchComparer = this.definitionArray[i][j];
                let result = handler(i as GU, j as GU, compareTo)
                if (result === false)
                {
                    return;
                }
            }
        }
    }

    public static createMatchDefinition(definitionSubgrid: Subgrid, inverseMatch: boolean, resultType: ResultType): MatchDefinition
    {
        return new MatchDefinition(
            definitionSubgrid.boundary.gu_cellsWide, definitionSubgrid.boundary.gu_cellsHigh,
            (gX: GU, gY: GU) => {
                let subgridCell = definitionSubgrid.cellAtOffset(gX, gY) as any;
                // TODO: Remove this once you are confident it's unnecessary
                if (subgridCell.borderColour === 'red')
                {
                    return notEquals(subgridCell)
                }
                else
                {
                    return equals(subgridCell)
                }
            }, inverseMatch, resultType);
    }
}

function notEquals(value: FuncCell): MatchComparer
{
    if (value.contentEquals(WILDCARD_CELL))
    {
        return (other_value: FuncCell) => false;
    }
    else
    {
        return (other_value: FuncCell) => ! value.contentEquals(other_value);
    }
}

function equals(value: FuncCell): MatchComparer
{
    if (value.contentEquals(WILDCARD_CELL))
    {
        return (other_value: FuncCell) => true;
    }
    else
    {
        return (other_value: FuncCell) => value.contentEquals(other_value);
    }
}