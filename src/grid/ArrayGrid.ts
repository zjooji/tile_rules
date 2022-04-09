import { CellRectBoundary } from "../CellRectBoundary";
import { Cell } from "../cell/Cell";
import { createGrid, GridCoordinate, GU, WILDCARD_CELL } from "../common";
import { Grid } from "./Grid";
import { MatchResult } from "../engine/MatchResult";
import { Subgrid } from "./Subgrid";
import { GridModifer } from "../engine/GridModifier";
import { RectCell } from "../cell/RectCell";
import { IconCell } from "../cell/IconCell";

export class ArrayGrid implements Grid
{

    public activeGrid: Cell[][];
    public inactiveGrid: Cell[][];
    public readonly id: string;

    constructor(
        _id: string,
        public gu_width: GU,
        public gu_height: GU,
        public defaultEntry: (gu_x: GU, gu_y: GU) => Cell)
    {
        this.id = _id;
        this.activeGrid = createGrid(gu_width, gu_height, defaultEntry);
        this.inactiveGrid = createGrid(gu_width, gu_height, defaultEntry);
    }

    forEachInBox(boundingBox: CellRectBoundary=undefined, handler: (gX: GU, gY: GU, cell: Cell) => false | void): void {
        let gu_x = boundingBox ? boundingBox.gu_x : 0 as GU,
            gu_y = boundingBox ? boundingBox.gu_y : 0 as GU,
            cellsWide = boundingBox ? boundingBox.gu_cellsWide : this.gu_width,
            cellsHigh = boundingBox ? boundingBox.gu_cellsHigh : this.gu_height;
        for (let gX = gu_x; gX < gu_x + cellsWide; gX++) {
            for (let gY = gu_y; gY < gu_y + cellsHigh; gY++) {
                let cell = this.activeGrid[gX][gY];
                let result = handler(
                    (gX - gu_x) as GU,
                    (gY - gu_y) as GU,
                    cell);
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

        let markFoundCandidate = (ruleSubgrid: Subgrid, subgridIndex: number, gX: GU, gY: GU, patX: GU, patY: GU) => {
            let ruleBoundary: CellRectBoundary = ruleSubgrid.boundary;
            let nextGx = gX,
                nextGy = gY;
            // No room for the pattern
            if (gY - patY > (this.gu_height - ruleBoundary.gu_cellsHigh) ||
                gX - patX > (this.gu_width - ruleBoundary.gu_cellsWide) ) {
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
            this.forEachInBox(boundingBox, (gX: GU, gY: GU, cell: Cell) => {
                let currentRect = cell;
                let thisKey = gX + "," + gY;
                if (gY <= this.gu_height - subgrid.boundary.gu_cellsHigh
                    && gX <= this.gu_width - subgrid.boundary.gu_cellsWide
                    && (
                        WILDCARD_CELL.contentEquals(subgrid.cellAtOffset(0 as GU, 0 as GU))
                        || currentRect.contentEquals(subgrid.cellAtOffset(0 as GU, 0 as GU))
                    )
                )
                {
                    markFoundCandidate(subgrid, i, gX, gY, 0 as GU, 0 as GU);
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
        for (let gX = 0; gX < this.gu_width; gX++)
        {
            for (let gY = 0; gY < this.gu_height; gY++)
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
            if (ruleSubgrid.applyPosition.gX + ruleSubgrid.toApply.boundary.gu_cellsWide > this.gu_width ||
                ruleSubgrid.applyPosition.gY + ruleSubgrid.toApply.boundary.gu_cellsHigh > this.gu_height)
            {
                console.warn("Attempt to apply rule which would require changing data outside the ArrayGrid");
                continue;
            }
            for (let gu_x = 0 as GU; gu_x < ruleSubgrid.toApply.boundary.gu_cellsWide ; gu_x = (gu_x + 1) as GU) {
                for (let gu_y = 0 as GU; gu_y < ruleSubgrid.toApply.boundary.gu_cellsHigh; gu_y = (gu_y + 1) as GU) {
                    let newCellValue = ruleSubgrid.toApply.cellAtOffset(gu_x, gu_y);
                    // Don't write the wildcards out to the grid as they are meant to just
                    // keep the values intact for now
                    if (! WILDCARD_CELL.contentEquals(newCellValue))
                    {
                        this.inactiveGrid[ruleSubgrid.applyPosition.gX + gu_x][ruleSubgrid.applyPosition.gY + gu_y] = newCellValue.clone();
                    }
                }
            }
        }

    }

    throwIfOutOfBounds(gX: GU, gY: GU)
    {
        if (gX < 0 || gX >= this.gu_width)
        {
            throw "gX is out of bounds " + gX;
        }
        if (gY < 0 || gY >= this.gu_height)
        {
            throw "gY is out of bounds " + gY
        }
    }

    cellAt(gX: GU, gY: GU): Cell
    {
        this.throwIfOutOfBounds(gX, gY);
        return this.activeGrid[gX][gY];
    }
    
    update(gX: GU, gY: GU, cell: Cell)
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