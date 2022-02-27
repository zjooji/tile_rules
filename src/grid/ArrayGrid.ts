import { CellRectBoundary } from "../CellRectBoundary";
import { Cell } from "../cell/Cell";
import { createGrid, GridCoordinate, WILDCARD_CELL } from "../common";
import { Grid } from "./Grid";
import { MatchResult } from "../engine/MatchResult";
import { Subgrid } from "./Subgrid";
import { GridModifer } from "../engine/GridModifier";
import { RectCell } from "../cell/RectCell";

export class ArrayGrid implements Grid
{

    public activeGrid: Cell[][];
    public inactiveGrid: Cell[][];

    constructor(
        public width: number,
        public height: number,
        public defaultEntry: (gX: number, gY: number) => Cell)
    {
        this.activeGrid = createGrid(width, height, defaultEntry);
        this.inactiveGrid = createGrid(width, height, defaultEntry);
    }

    forEachInBox(boundingBox: CellRectBoundary=undefined, handler: (gX: number, gY: number, cell: Cell) => false | void): void {
        let x = boundingBox ? boundingBox.x : 0,
            y = boundingBox ? boundingBox.y : 0,
            cellsWide = boundingBox ? boundingBox.cellsWide : this.width,
            cellsHigh = boundingBox ? boundingBox.cellsHigh : this.height;
        for (let gX = x; gX < x + cellsWide; gX++) {
            for (let gY = y; gY < y + cellsHigh; gY++) {
                let cell = this.activeGrid[gX][gY];
                let result = handler(gX - x, gY - y, cell);
                if (result === false)
                {
                    return;
                }
            }
        }
    }

    findMatches(ruleSubgrids: Subgrid[], boundingBox: CellRectBoundary|undefined)
    {
        // TODO: do a precheck for if the application of a rule will
        //       result in a rule being applied that is out of bounds
        let candidates: {[index: string]: GridCoordinate[]} = {};
        let matches: MatchResult[] = [];

        let markFoundCandidate = (ruleSubgrid: Subgrid, subgridIndex: number, gX: number, gY: number, patX: number, patY: number) => {
            let ruleBoundary: CellRectBoundary = ruleSubgrid.boundary;
            let nextGx = gX,
                nextGy = gY;
            // No room for the pattern
            if (gY - patY > (this.height - ruleBoundary.cellsHigh) ||
                gX - patX > (this.width - ruleBoundary.cellsWide) ) {
                return;
            }
            if (patY < (ruleBoundary.cellsHigh - 1)) {
                nextGy += 1;
            }
            else {
                nextGy = gY - (ruleBoundary.cellsHigh - 1);
                nextGx += 1;
            }
            let nextKey = nextGx + "," + nextGy;
            if (candidates[nextKey] === undefined) {
                candidates[nextKey] = [];
            }
            let nextPatX = patX,
                nextPatY = patY;
            if (patY < ruleBoundary.cellsHigh - 1) {
                nextPatY += 1;
            }
            else if (patX < ruleBoundary.cellsWide - 1) {
                nextPatY = 0;
                nextPatX += 1;
            }
            else {
                let match = {
                    index: subgridIndex,
                    gX: gX - ruleBoundary.cellsWide + 1,
                    gY: gY - ruleBoundary.cellsHigh + 1}
                if (boundingBox)
                {
                    match.gX += boundingBox.x
                    match.gY += boundingBox.y
                }
                matches.push(match);
                return;
            }
            candidates[nextKey].push({gX: nextPatX, gY: nextPatY});
        }
        let whiteCell = new RectCell()
        for (var i = 0; i < ruleSubgrids.length; i++) {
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
                continue;
            }
            candidates = {};
            // TODO: PERF instead of just searching for cell 0, search for the cell value
            //       that is least common in the destination grid
            this.forEachInBox(boundingBox, (gX: number, gY: number, cell: Cell) => {
                let currentRect = cell;
                let thisKey = gX + "," + gY;
                if (gY <= this.height - subgrid.boundary.cellsHigh
                    && gX <= this.width - subgrid.boundary.cellsWide
                    && (
                        WILDCARD_CELL.contentEquals(subgrid.cellAtOffset(0, 0))
                        || currentRect.contentEquals(subgrid.cellAtOffset(0, 0))
                    )
                )
                {
                    markFoundCandidate(subgrid, i, gX, gY, 0, 0);
                }
                if (candidates[thisKey] !== undefined) {
                    let candidateList = candidates[thisKey];
                    for (let j = 0; j < candidateList.length; j++) {
                        const candidate = candidateList[j];
                        if (WILDCARD_CELL.contentEquals(subgrid.cellAtOffset(candidate.gX, candidate.gY))
                            || currentRect.contentEquals(subgrid.cellAtOffset(candidate.gX, candidate.gY))) {
                            markFoundCandidate(subgrid, i, gX, gY, candidate.gX, candidate.gY);
                        }
                    }
                    candidates[thisKey] = undefined;
                }
            });   
        }
        return matches;
    }

    matches(ruleSubgrids: Subgrid[]): MatchResult[] {
        // TODO: do a precheck for if the application of a rule will
        //       result in a rule being applied that is out of bounds
        return this.findMatches(ruleSubgrids, undefined);
    }

    copyActiveToInactive()
    {
        for (let gX = 0; gX < this.width; gX++)
        {
            for (let gY = 0; gY < this.height; gY++)
            {
                this.inactiveGrid[gX][gY] = this.activeGrid[gX][gY]
            }
        }
    }

    applyRules(ruleSubgrids: GridModifer[]): void
    {
        this.copyActiveToInactive()
        // TODO: prevent application of rules which go outside the 
        for (let i = 0; i < ruleSubgrids.length; i++)
        {
            let ruleSubgrid = ruleSubgrids[i];
            // TODO: Check for conflicts with other rules
            if (ruleSubgrid.applyPosition.gX + ruleSubgrid.toApply.boundary.cellsWide > this.width ||
                ruleSubgrid.applyPosition.gY + ruleSubgrid.toApply.boundary.cellsHigh > this.height)
            {
                console.warn("Attempt to apply rule which would require changing data outside the ArrayGrid");
                continue;
            }
            for (let x = 0; x < ruleSubgrid.toApply.boundary.cellsWide ; x++) {
                for (let y = 0; y < ruleSubgrid.toApply.boundary.cellsHigh; y++) {
                    let newCellValue = ruleSubgrid.toApply.cellAtOffset(x, y);
                    // Don't write the wildcards out to the grid as they are meant to just
                    // keep the values intact for now
                    if (! WILDCARD_CELL.contentEquals(newCellValue))
                    {
                        this.inactiveGrid[ruleSubgrid.applyPosition.gX + x][ruleSubgrid.applyPosition.gY + y] = newCellValue.clone();
                    }
                }
            }
        }

    }

    throwIfOutOfBounds(gX: number, gY: number)
    {
        if (gX < 0 || gX >= this.width)
        {
            throw "gX is out of bounds " + gX;
        }
        if (gY < 0 || gY >= this.height)
        {
            throw "gY is out of bounds " + gY
        }
    }

    cellAt(gX: number, gY: number): Cell
    {
        this.throwIfOutOfBounds(gX, gY);
        return this.activeGrid[gX][gY];
    }
    
    update(gX: number, gY: number, cell: Cell)
    {
        this.throwIfOutOfBounds(gX, gY);
        this.activeGrid[gX][gY] = cell;
    }

    step(): void {
        let tempGrid = this.activeGrid;
        this.activeGrid = this.inactiveGrid;
        this.inactiveGrid = tempGrid;
    }

    public cancelStep(): void {
    }
}