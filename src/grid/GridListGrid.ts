import { CellRectBoundary } from "../CellRectBoundary";
import { COLOR_GREY, GridCoordinate, GU, MAIN_GRID_HEIGHT, MAIN_GRID_WIDTH } from "../constants";
import { DEFAULT_GRID_DIMENSIONS, findMatches, InteractionOptions } from "../common";
import { FuncCell } from "../cell/FuncCell";
import { GridModifer } from "../engine/GridModifier";
import { Grid } from "./Grid";
import { GridCell, MatchIterator, verticalGridCellIterator } from "./utils";
import { MatchDefinition } from "../engine/MatchDefinition";
import { MouseDownOwner } from "../MouseDownOwner";
import { Subgrid } from "./Subgrid";
import { editorGrid, getEditorGridCoordinate, getLayout } from "../tile_rules";
import { ScrollableSubgridElement } from "../layout/ScrollableSubgridElement";
import { DragAndDropGrid } from "./DragAndDropGrid";

let subgridLookup: {[index: string]: Subgrid} = {}
let subgridList: Array<Subgrid> = [];

export function addGrid(grid: Grid, subgrid: Subgrid | undefined = undefined)
{
    if (subgrid === undefined)
    {
        subgrid = new Subgrid(grid, new CellRectBoundary(0 as GU, 0 as GU, MAIN_GRID_WIDTH, MAIN_GRID_HEIGHT));
    }
    subgridLookup[grid.id] = subgrid;
    if (subgridLookup[grid.id])
    {
        for (let i = 0; i < subgridList.length; i++)
        {
            if (subgridList[i].grid.id === grid.id)
            {
                subgridList[i] = subgrid;
                return;
            }
        }
    }
    subgridList.push(subgrid);
}

export function getSubgridById(id: string): Subgrid
{
    return subgridLookup[id];
}

export function eachKnownSubgrid(processor_callback: (subgrid: Subgrid) => void)
{
    for (let id in subgridLookup)
    {
        if (! subgridLookup.hasOwnProperty(id))
        {
            continue;
        }
        processor_callback(subgridLookup[id]);
    }
}


export class GridListGrid implements Grid, MouseDownOwner
{
    static instance?: GridListGrid;
    readonly id = 'gridList';
    private gridList: Array<Grid> = [];
    private downCoordinate: GridCoordinate|null;

    private constructor()
    {
    }

    onMouseMove(coordinate: GridCoordinate): void {
        if (this.downCoordinate !== null && !(coordinate.gX === this.downCoordinate.gX && coordinate.gY === this.downCoordinate.gY))
        {
            let downCell = this.cellAt(this.downCoordinate.gX, this.downCoordinate.gY);
            DragAndDropGrid.getInstance().startDrag(downCell);
            this.downCoordinate = null;
        }
    }

    onMouseUp(coordinate: GridCoordinate|null): void {
        console.debug("GridListGrid.onMouseUp", coordinate)
        if ( this.downCoordinate !== null &&
             coordinate !== null &&
             coordinate.gX === this.downCoordinate.gX &&
             coordinate.gY === this.downCoordinate.gY &&
             coordinate.gY >= 0 && coordinate.gY < subgridList.length)
        {
            editorGrid.openGridTab(subgridList[coordinate.gY].grid.id)
        }
        this.downCoordinate = null;
    }

    matches(matchDefinitions: MatchDefinition[]): Array<() => MatchIterator> {
        let applyBoundary = new CellRectBoundary(0 as GU, 0 as GU, 1 as GU, this.gridList.length as GU);
        return findMatches(this, matchDefinitions, undefined, applyBoundary);
    }

    public static getInstance(): GridListGrid
    {
        if (! GridListGrid.instance)
        {
            GridListGrid.instance = new GridListGrid()
        }
        return GridListGrid.instance;
    }

    onMouseDown(gu_x: GU, gu_y: GU): MouseDownOwner {
        console.debug("GridListGrid.onMouseDown")
        //editorGrid.activeGridLayouts["main"]
        this.downCoordinate = null;
        if (this.getValidInteractions(gu_x, gu_y) & InteractionOptions.Click)
        {
            this.downCoordinate = {gX: gu_x, gY: gu_y};
            return this;
        }
        return null;
    }

    getValidInteractions(gu_x: GU, gu_y: GU): InteractionOptions {
        if (gu_x === 0 && gu_y >= 0 && gu_y < subgridList.length)
        {
            console.debug("GridListGrid.getValidInteractions Click")
            return InteractionOptions.Click;
        }
        console.debug("GridListGrid.getValidInteractions None")
        return InteractionOptions.None
    }

    applyRules(gridModifiers: GridModifer[]): void {
        if (gridModifiers.length > 0)
        {
            throw new Error("Unable to update the gridList");
        }
    }

    cancelStep(): void {
        throw new Error("Method not implemented.");
    }

    update(gu_x: number, gu_y: number, cell: FuncCell): void {
        throw new Error("Method not implemented.");
    }

    step(): void {
    }

    serialized(): string|null {
        return null;
    }

    loadStateFromJson(version: number, jsonData: any): void {
        throw "gridList does not support loadStateFromJson"
    }

    toJson(): { id: string, className: string, state: any; } | null {
        return null;
    }

    forEachInBox(boundingBox: CellRectBoundary, handler: (gu_x: GU, gu_y: GU, cell: FuncCell) => false | void): void
    {
        boundingBox.forEachGU((gX: GU, gY: GU) => handler(gX, gY, this.cellAt(gX, gY)));
    }

    cellIterator(boundingBox: CellRectBoundary|null): Iterator<GridCell, GridCell|undefined> {
        return verticalGridCellIterator(this, boundingBox);
    }

    cellAt(gu_x: GU, gu_y: GU): FuncCell {
        if (gu_x !== 0)
        {
            return FuncCell.forImageCell(COLOR_GREY, "outOfBounds")
        }
        else {
            let cell = FuncCell.forImageCell(COLOR_GREY, "outOfBounds");
            if (gu_y < subgridList.length)
            {
                cell = FuncCell.forImageCell(COLOR_GREY, subgridList[gu_y].grid.id);
            }
            return cell;
        }
    };

    gridDimensions(): CellRectBoundary {
        return DEFAULT_GRID_DIMENSIONS;
    }


}
