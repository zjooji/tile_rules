
import { CellRectBoundary } from './CellRectBoundary';
import {Cell} from './cell/Cell';
import { Grid } from './grid/Grid';
import { IconCell } from './cell/IconCell';
import { MatchResult } from './engine/MatchResult';
import { Subgrid } from './grid/Subgrid';
import { RectCell } from './cell/RectCell';
import { GridCell, MatchIterator } from './grid/utils';

export const GRID_WIDTH: GU = 90 as GU;
export const GRID_HEIGHT: GU = 70 as GU;

export const COLOR_GREY = "#CCCCCC";
export const WILDCARD_CELL = new IconCell('white', 'centerDot');
export const BG_CELL = new RectCell("white", "white")
export const DEFAULT_CELL = new RectCell(COLOR_GREY, "white")
export const ACTIVE_CELL = new RectCell(COLOR_GREY, "black")
// Standard small icons are 16 * 16
// we need room for border either side and a space
// Note: If you make these larger, the background will start to show behind IconCells.
export const px_cellWidth: PX = 18 as PX;
export const px_cellHeight: PX = 18 as PX;

export interface IDrawable {
    draw(ctxt: CanvasRenderingContext2D, cellX: number, cellY: number): {width: number, height: number};
}

export interface ICloneable
{
    clone(): any
}

export interface INamedLayout {
    name: string
}

// Short for pixels, so I can clearly separate use
// of pixels vs grid units
export type PX = number & {__brand: "PX"}

// Short for GridUnit so I don't accidentally
// Mess up and mix grid units with pixel units
export type GU = number & {__brand: "GU"}

export interface GridCoordinate {
    gX: GU,
    gY: GU
}

export class GridMouseEvent
{
    constructor(
        public grid: Grid,
        public cellArea: CellRectBoundary,
        public cellAreaOffset: GridCoordinate,
        public domEvent: MouseEvent)
    {
    }
}

export interface ICellAreaMouseEventHandler
{
    mouseup(gmEvent: GridMouseEvent): void;
    mousedown(gmEvent: GridMouseEvent): void;
    mousemove(gmEvent: GridMouseEvent): void;
}

export function createGrid(cellsWide: GU, cellsHigh: GU, defaultEntry: (gX: GU, gY: GU) => Cell): Cell[][] {
    var arr = new Array(cellsWide)
    for (let i = 0; i < arr.length; i++) {
        arr[i] = new Array(cellsHigh);
        for (let j = 0; j < cellsHigh; j++) {
            arr[i][j] = defaultEntry(i as GU, j as GU);
        }
    }
    return arr;
}

export function findMatches(grid: Grid, ruleSubgrids: Subgrid[], applyBoundary: CellRectBoundary|undefined, boundingBox: CellRectBoundary|undefined):  Array<() => MatchIterator>
{
    let matchIterators: Array<() => MatchIterator> = Array(ruleSubgrids.length);
    //
    applyBoundary = applyBoundary || boundingBox;
    let markFoundCandidate = (candidates: {[index: string]: GridCoordinate[]}, ruleSubgrid: Subgrid, subgridIndex: number, gX: GU, gY: GU, patX: GU, patY: GU): MatchResult|undefined => {
        let ruleBoundary: CellRectBoundary = ruleSubgrid.boundary;
        let nextGx = gX,
            nextGy = gY;
        // No room for the pattern
        if (gY - patY > (applyBoundary.gu_cellsHigh - ruleBoundary.gu_cellsHigh) ||
            gX - patX > (applyBoundary.gu_cellsWide - ruleBoundary.gu_cellsWide) ) {
            return;
        }
        if (patY < (ruleBoundary.gu_cellsHigh - 1)) {
            nextGy = (nextGy + 1) as GU;
        }
        else {
            nextGy = (gY - (ruleBoundary.gu_cellsHigh - 1)) as GU;
            nextGx = (nextGx + 1) as GU;
        }
        let nextKey = nextGx + "," + nextGy;
        if (candidates[nextKey] === undefined) {
            candidates[nextKey] = [];
        }
        let nextPatX = patX,
            nextPatY = patY;
        if (patY < ruleBoundary.gu_cellsHigh - 1) {
            nextPatY = (nextPatY + 1) as GU;
        }
        else if (patX < ruleBoundary.gu_cellsWide - 1) {
            nextPatY = 0 as GU;
            nextPatX = (nextPatX + 1) as GU;
        }
        else {
            let match = {
                index: subgridIndex,
                gX: (gX - ruleBoundary.gu_cellsWide + 1) as GU,
                gY: (gY - ruleBoundary.gu_cellsHigh + 1) as GU}
            if (boundingBox)
            {
                match.gX = (match.gX + boundingBox.gu_x) as GU
                match.gY = (match.gY + boundingBox.gu_y) as GU
            }
            return match;
        }
        candidates[nextKey].push({gX: nextPatX, gY: nextPatY});
        return undefined;
    }
    let whiteCell = new RectCell()
    for (var i = 0; i < ruleSubgrids.length; i++) {
        // TODO: do a precheck for if the application of a rule will
        //       result in a rule being applied that is out of bounds
        let subgrid = ruleSubgrids[i];

        let allWhite = true;
        subgrid.grid.forEachInBox(subgrid.boundary, (sgX: number, sgY: number, cell: Cell) => {
            if (! cell.contentEquals(whiteCell))
            {
                allWhite = false;
                return false;
            }
        });

        if (allWhite)
        {
            // Processing these gives all kinds of strange anomalies
            // best to ignore for now
            matchIterators[i] = () => {
                return {
                    next: function() {
                        return {
                            value: undefined,
                            done: true
                        }
                    },
                    expectedMatches() {
                        return 0
                    }
                }
            }
        }
        else {
            // TODO: PERF instead of just searching for cell 0, search for the cell value
            //       that is least common in the destination grid
            let candidates: {[index: string]: GridCoordinate[]} = {};
            let matches: Array<MatchResult> = [];
            matchIterators[i] = () => {
                let matchIterator = {
                    cellIterator: subgrid.grid.cellIterator(boundingBox),
                    candidates: candidates,
                    matches: matches,
                    next: function(): {value: MatchResult, done: false} | {value: undefined, done: true} {
                        while (true)
                        {
                            if (matches.length > 0)
                            {
                                return {
                                    value: matches.pop(),
                                    done: false
                                }
                            }
                            let gridCell = matchIterator.cellIterator.next();
                            if (gridCell.done)
                            {
                                return {
                                    value: undefined,
                                    done: true
                                };
                            }
                            let gX = gridCell.value.gX, gY = gridCell.value.gY, currentRect = gridCell.value.cell;
                            let thisKey = gX + "," + gY;
                            if (gY <= applyBoundary.gu_cellsHigh - subgrid.boundary.gu_cellsHigh
                                && gX <= applyBoundary.gu_cellsWide - subgrid.boundary.gu_cellsWide
                                && (
                                    WILDCARD_CELL.contentEquals(subgrid.cellAtOffset(0 as GU, 0 as GU))
                                    || currentRect.contentEquals(subgrid.cellAtOffset(0 as GU, 0 as GU))
                                )
                            )
                            {
                                markFoundCandidate(matchIterator.candidates, subgrid, i, gX, gY, 0 as GU, 0 as GU);
                            }
                            if (candidates[thisKey] !== undefined) {
                                let candidateList = candidates[thisKey];
                                for (let j = 0; j < candidateList.length; j++) {
                                    const candidate = candidateList[j];
                                    if (WILDCARD_CELL.contentEquals(subgrid.cellAtOffset(candidate.gX, candidate.gY))
                                        || currentRect.contentEquals(subgrid.cellAtOffset(candidate.gX, candidate.gY))) {
                                        markFoundCandidate(matchIterator.candidates, subgrid, i, gX, gY, candidate.gX, candidate.gY);
                                    }
                                }
                                candidates[thisKey] = undefined;
                            }
                            return {
                                value: undefined,
                                done: true
                            };
                        }
                    },
                    expectedMatches() {
                        return applyBoundary.gu_cellsHigh * applyBoundary.gu_cellsWide;
                    }
                }
                return matchIterator;
            }
        }
    }
    return matchIterators;
}

export class TileEvent<T>
{
    private callbacks: ((arg0: T) => any)[] = [];

    constructor()
    {
    }

    addEventListener(listener: (arg0: T) => any) {
        for (let callback of this.callbacks)
        {
            if (callback === listener)
            {
                return
            }
        }
        this.callbacks.push(listener)
    }

    removeEventListener(listener: (arg0: T) => any)
    {
        let callbackIndex = this.callbacks.indexOf(listener)
        if (callbackIndex >= 0)
        {
            this.callbacks.splice(callbackIndex, 1)
        }
    }

    dispatchEvent = function(arg0: T){
        for (let callback of this.callbacks)
        {
            callback(arg0)
        }
    }
}
