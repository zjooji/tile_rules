import { Cell } from "../cell/Cell";
import { CellRectBoundary } from "../CellRectBoundary";
import { GridCoordinate, GU } from "../common";
import { MatchResult } from "../engine/MatchResult";
import { Grid } from "./Grid";


export interface MatchIterator
{
    next(): {value: MatchResult|undefined, done: boolean}
    expectedMatches(): number
    // This is a shortcut useful for things like binary grids where you
    // always match or dont match at all this can be used to tell the matching
    // algorithm to not bother anding the result because you know it won't exclude
    // any results
    matchesAllCells?: boolean;
}

export type GridCell = GridCoordinate & {cell: Cell};

export function priorTo(a: GridCoordinate, b: GridCoordinate)
{
    // Returns boolean indicating if a is prior to b in processsing order or not
    return a.gX < b.gX || (a.gX === b.gX && a.gY < b.gY)
}

export function horizontalGridCellIterator(grid: Grid, boundingBox: CellRectBoundary=undefined): Iterator<GridCell, undefined>
{
    let gu_x = boundingBox ? boundingBox.gu_x : 0 as GU,
        gu_y = boundingBox ? boundingBox.gu_y : 0 as GU,
        cellsWide = boundingBox ? boundingBox.gu_cellsWide : this.gu_width,
        cellsHigh = boundingBox ? boundingBox.gu_cellsHigh : this.gu_height;
    let iterator = {
        gu_x: gu_x,
        gu_y: gu_y,
        next: function(): {value: undefined, done: true} | {value: GridCell, done: false}
        {
            if (iterator.gu_y >= cellsHigh)
            {
                return {
                    value: undefined,
                    done: true
                }
            }
            iterator.gu_x = (iterator.gu_x + 1) % cellsWide as GU
            if (iterator.gu_x === 0)
            {
                iterator.gu_y = (iterator.gu_y + 1) as GU
            }
            return {
                value: {
                    gX: iterator.gu_x,
                    gY: iterator.gu_y,
                    cell: grid.cellAt(iterator.gu_x, iterator.gu_y),
                },
                done: false
            };
        }
    }
    return iterator;
}


export function verticalGridCellIterator(grid: Grid, boundingBox: CellRectBoundary=undefined): Iterator<GridCell, undefined>
{
    let gu_x = boundingBox ? boundingBox.gu_x : 0 as GU,
        gu_y = boundingBox ? boundingBox.gu_y : 0 as GU,
        cellsWide = boundingBox ? boundingBox.gu_cellsWide : this.gu_width,
        cellsHigh = boundingBox ? boundingBox.gu_cellsHigh : this.gu_height;
    let iterator = {
        gu_x: gu_x,
        gu_y: gu_y,
        next: function(): {value: undefined, done: true} | {value: GridCell, done: false}
        {
            if (iterator.gu_x >= cellsWide)
            {
                return {
                    value: undefined,
                    done: true
                }
            }
            let currentMatch: {value: GridCell, done: false} = {
                value: {
                    gX: iterator.gu_x,
                    gY: iterator.gu_y,
                    cell: grid.cellAt(iterator.gu_x, iterator.gu_y),
                },
                done: false
            };
            iterator.gu_y = (iterator.gu_y + 1) % cellsHigh as GU;
            if (iterator.gu_y === 0)
            {
                iterator.gu_x = (iterator.gu_x + 1) as GU
            }
            return currentMatch;
        }
    }
    return iterator;
}



// A hacky little function for treating lists like an iterator generator
export function matchResultArrayIterator(matchResults: MatchResult[]): () => MatchIterator
{
    return () => {
        let matchIterator = {
            i: 0,
            next: function(): ({value: undefined, done: true} | {value: MatchResult, done: false})
            {
                if (matchIterator.i < matchResults.length)
                {
                    matchIterator.i += 1;
                    return {
                        value: matchResults[matchIterator.i - 1],
                        done: false
                    };
                }
                else
                {
                    return {
                        value: undefined,
                        done: true
                    };
                }
            },
            expectedMatches: function() {
                return matchResults.length;
            }
        }
        return matchIterator;
    }
}

export function wrapIteratorSource(
    iteratorSource: () => MatchIterator,
    resultWrapper: (result: MatchResult) => MatchResult ): () => MatchIterator
{
    let newSource: () => MatchIterator = () => {
        let wrappedIterator = iteratorSource()
        let iterator = {
            wrappedIterator: wrappedIterator,
            next: () => {
                let result = iterator.wrappedIterator.next();
                if (result.done)
                {
                    return result;
                }
                else
                {
                    result.value = resultWrapper(result.value)
                }
                return result;
            },
            expectedMatches: wrappedIterator.expectedMatches
        }
        return iterator;
    }
    Object.assign(newSource.prototype, iteratorSource)
    return newSource;
}