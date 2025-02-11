import { CellRectBoundary } from "../CellRectBoundary";
import { createGrid, findMatches, InteractionOptions, WILDCARD_CELL } from "../common";
import { COLOR_GREY, GU } from '../constants'
import { FuncCell } from "../cell/FuncCell";
import { Grid } from "./Grid";
import { GridModifer } from "../engine/GridModifier";
import { GridCell, MatchIterator, verticalGridCellIterator } from "./utils";
import { MatchDefinition } from "../engine/MatchDefinition";
import { MouseDownOwner } from "../MouseDownOwner";
import { getSubgridById } from "./GridListGrid";

export class ArrayGrid implements Grid
{

    public activeGrid: FuncCell[][];
    public inactiveGrid: FuncCell[][];
    public readonly id: string;

    constructor(
        _id: string,
        public gu_width: GU,
        public gu_height: GU,
        public defaultEntry: (gu_x: GU, gu_y: GU) => FuncCell)
    {
        this.id = _id;
        this.activeGrid = createGrid(gu_width, gu_height, defaultEntry);
        this.inactiveGrid = createGrid(gu_width, gu_height, defaultEntry);
    }

    forEachInBox(boundingBox: CellRectBoundary=undefined, handler: (gX: GU, gY: GU, cell: FuncCell) => false | void): void {
        let gu_x = boundingBox ? boundingBox.gu_x : 0 as GU,
            gu_y = boundingBox ? boundingBox.gu_y : 0 as GU,
            cellsWide = boundingBox ? boundingBox.gu_cellsWide : this.gu_width,
            cellsHigh = boundingBox ? boundingBox.gu_cellsHigh : this.gu_height;
        let outOfBounds = FuncCell.forImageCell(COLOR_GREY, "outOfBounds");
        for (let gX = gu_x; gX < gu_x + cellsWide; gX++) {
            for (let gY = gu_y; gY < gu_y + cellsHigh; gY++) {
                let cell = outOfBounds;
                if (gX < this.gu_width && gY < this.gu_height)
                {
                    cell = this.activeGrid[gX][gY]
                }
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

    cellIterator(boundingBox: CellRectBoundary|null): Iterator<GridCell, GridCell|undefined> {
        return verticalGridCellIterator(this, boundingBox);
    }

    matches(matchDefinitions: MatchDefinition[]): Array<() => MatchIterator> {
        // TODO: do a precheck for if the application of a rule will
        //       result in a rule being applied that is out of bounds
        let applyBoundary = new CellRectBoundary(0 as GU, 0 as GU, this.gu_width, this.gu_height);
        return findMatches(this, matchDefinitions, undefined, applyBoundary);
    }

    copyActiveToInactive()
    {
        for (let gX = 0; gX < this.gu_width; gX++)
        {
            for (let gY = 0; gY < this.gu_height; gY++)
            {
                this.inactiveGrid[gX][gY] = this.activeGrid[gX][gY];
            }
        }
    }

    applyRules(gridModifiers: GridModifer[]): void
    {
        this.copyActiveToInactive()
        for (let j = 0; j < gridModifiers.length; j++)
        {
            let gridModifier = gridModifiers[j]
            // TODO: prevent application of rules which go outside the bounds
            //       of the surface being applied to
            for (let i = 0; i < gridModifier.applyPosition.length; i++)
            {
                let modifyPosition = gridModifier.applyPosition[i]
                // TODO: Check for conflicts with other rules
                if (modifyPosition.gX + gridModifier.toApply.boundary.gu_cellsWide > this.gu_width ||
                    modifyPosition.gY + gridModifier.toApply.boundary.gu_cellsHigh > this.gu_height)
                {
                    console.warn("Attempt to apply rule which would require changing data outside the ArrayGrid");
                    continue;
                }
                for (let gu_x = 0 as GU; gu_x < gridModifier.toApply.boundary.gu_cellsWide ; gu_x = (gu_x + 1) as GU) {
                    for (let gu_y = 0 as GU; gu_y < gridModifier.toApply.boundary.gu_cellsHigh; gu_y = (gu_y + 1) as GU) {
                        let newCellValue = gridModifier.toApply.cellAtOffset(gu_x, gu_y);
                        let xRef = modifyPosition.gX + gu_x,
                            yRef = modifyPosition.gY + gu_y;
                        if (xRef < 0 || xRef > this.inactiveGrid.length)
                        {
                            console.log(`Attempt made to apply rule modifying out of range x value for (x, y) point (${xRef}, ${yRef})`);
                        }
                        else if (yRef < 0 || yRef > this.inactiveGrid[xRef].length)
                        {
                            console.log(`Attempt made to apply rule modifying out of range y value for (x, y) point (${xRef}, ${yRef})`);
                        }
                        else if ( newCellValue.getImageId() && newCellValue.toJson().state.metaImageId === "copy")
                        {
                            let imageId = newCellValue.getImageId();
                            let subgrid = getSubgridById(imageId);
                            this.inactiveGrid[xRef][yRef] = subgrid.grid.cellAt(xRef as GU, yRef as GU);
                        }
                        // Don't write the wildcards out to the grid as they are meant to just
                        // keep the values intact for now
                        else if (! WILDCARD_CELL.contentEquals(newCellValue))
                        {

                            this.inactiveGrid[modifyPosition.gX + gu_x][modifyPosition.gY + gu_y] = newCellValue;
                        }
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

    cellAt(gX: GU, gY: GU): FuncCell
    {
        this.throwIfOutOfBounds(gX, gY);
        return this.activeGrid[gX][gY];
    }

    update(gX: GU, gY: GU, cell: FuncCell)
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

    public gridDimensions(): CellRectBoundary {
        return new CellRectBoundary(0 as GU, 0 as GU, this.gu_width, this.gu_height);
    }

    toJson(): { id: string, className: string, state: any } | null {
        let inactiveGridJson: any[][];
        if (this.inactiveGrid.length === 0)
        {
            inactiveGridJson = []
        }
        else
        {
            inactiveGridJson = new Array<Array<any>>(this.inactiveGrid.length);
            for (let i in this.inactiveGrid)
            {
                inactiveGridJson[i] = new Array<any>(this.inactiveGrid[i].length);
                for (let j in this.inactiveGrid[i])
                {
                    inactiveGridJson[i][j] = this.inactiveGrid[i][j].toJson()
                }
            }
        }

        let activeGridJson: any[][];
        if (this.activeGrid.length === 0)
        {
            activeGridJson = []
        }
        else
        {
            activeGridJson = new Array<Array<any>>(this.activeGrid.length);
            for (let i in this.activeGrid)
            {
                activeGridJson[i] = new Array<any>(this.activeGrid[i].length);
                for (let j in this.activeGrid[i])
                {
                    activeGridJson[i][j] = this.activeGrid[i][j].toJson()
                }
            }
        }

        return {
            id: this.id,
            className: "ArrayGrid",
            state: {
                gu_width: this.gu_width,
                gu_height: this.gu_height,
                inactiveGrid: inactiveGridJson,
                activeGrid: activeGridJson
            }
        };
    }

    loadStateFromJson(version: number, data: any): void {
        if (!data.activeGrid || !data.inactiveGrid)
        {
            console.error("Unable to loadStateFromJson for ArrayGrid ", this.id, data);
        }

        if (data.activeGrid.length !== this.activeGrid.length)
        {
            console.warn("loadStateFromJson data and activeGrid x dimension lengths don't match", this.id, data.length, this.activeGrid.length)
        }
        if (data.length > 0 && (this.activeGrid.length === 0 ||  data[0].length !== this.activeGrid[0].length))
        {
            console.warn("loadStateFromJson data and active grid y dimension lengths don't match", this.id, data.length, this.activeGrid.length)
        }
        if (this.activeGrid.length !== this.inactiveGrid.length || this.activeGrid.length === 0 || this.inactiveGrid.length == 0 || this.inactiveGrid[0].length !== this.activeGrid[0].length)
        {
            console.error("Mismatching inactive/active grid sizes, seems like a bug?", this.id, this.activeGrid, this.inactiveGrid)
            throw "Can't loadStateFromJson when inactive and active grid lengths don't match"
        }
        for (let gX = 0; gX < this.activeGrid.length && gX < data.activeGrid.length; gX++)
        {
            for (let gY = 0; gY < this.activeGrid[gX].length && gY < data.activeGrid[gX].length; gY++)
            {
                this.activeGrid[gX][gY] = FuncCell.fromJson(version, data.activeGrid[gX][gY]);
                this.inactiveGrid[gX][gY] = FuncCell.fromJson(version, data.inactiveGrid[gX][gY]);
            }
        }
        console.log("finished loading ArrayGrid", this.id);
    }

    getValidInteractions(gX: GU, gY: GU): InteractionOptions {
        if (gX >= 0 && gX < this.gu_width && gY >= 0 && gY < this.gu_height) {
            return InteractionOptions.PaintBorder | InteractionOptions.PaintCell;
        }
        return InteractionOptions.None;
    }

    onMouseDown(gu_x: GU, gu_y: GU): MouseDownOwner|null {
        return null;
    }
}