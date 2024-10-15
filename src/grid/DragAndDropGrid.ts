import { CellRectBoundary } from "../CellRectBoundary";
import { GridCoordinate, GRID_HEIGHT, GRID_WIDTH, GU, COLOR_GREY } from "../constants";
import { DEFAULT_CELL, DEFAULT_GRID_DIMENSIONS, InteractionOptions } from "../common";
import { FuncCell } from "../cell/FuncCell";
import { GridModifer } from "../engine/GridModifier";
import { MatchDefinition } from "../engine/MatchDefinition";
import { editorGrid } from "../tile_rules";
import { Grid } from "./Grid";
import { GridCell, MatchIterator, verticalGridCellIterator } from "./utils";
import { MouseDownOwner } from "../MouseDownOwner";

export class DragAndDropGrid implements Grid
{
    static instance?: DragAndDropGrid;

    heldCell: FuncCell|undefined;

    lastStepPosition: GridCoordinate|undefined
    currentPosition: GridCoordinate|undefined;

    readonly id = 'dragAndDrop';

    private constructor()
    {
    }

    onMouseDown(gu_x: GU, gu_y: GU): MouseDownOwner {
        return null;
    }
    getValidInteractions(gu: GU, gu_y: GU): InteractionOptions {
        return InteractionOptions.None;
    }

    public static getInstance(): DragAndDropGrid
    {
        if (! DragAndDropGrid.instance)
        {
            DragAndDropGrid.instance = new DragAndDropGrid()
        }
        return DragAndDropGrid.instance;
    }

    matches(matchDefinitions: MatchDefinition[]): Array<() => MatchIterator> {
        throw new Error("Method not implemented.");
    }

    applyRules(gridModifiers: GridModifer[]): void {
        if (gridModifiers.length > 0)
        {
            throw new Error("Method not implemented.");
        }
    }

    startDrag(fromCoordinate: GridCoordinate)
    {
        let draggedCell = editorGrid.cellAt(fromCoordinate.gX, fromCoordinate.gY)
        if (draggedCell.isImage() && draggedCell.getImageId() !== 'expandArrows')
        {
            this.heldCell = draggedCell;
            return true;
        }
        return false;
    }

    doDrag(toCoordinate: GridCoordinate) {
        this.currentPosition = toCoordinate;
    }

    doDrop(endCoordinate: GridCoordinate)
    {
        this.currentPosition = endCoordinate;
        if (endCoordinate.gX < editorGrid.gu_width + 1)
        {
            let cellToTheRight = editorGrid.cellAt((endCoordinate.gX + 1) as GU, endCoordinate.gY);
            let dropLeft = FuncCell.forImageCell(COLOR_GREY, "dropLeft");
            if (cellToTheRight.getImageId() == dropLeft.getImageId() )
            {
                console.log("Dropping", this.heldCell, endCoordinate);
                let cellAtEnd: any = editorGrid.cellAt(endCoordinate.gX, endCoordinate.gY);
                let cellToDrop = this.heldCell;
                if (cellAtEnd.borderColour !== undefined)
                {
                    cellToDrop = cellToDrop.withUpdatedBorderColour(cellAtEnd.borderColour);
                }
                editorGrid.update(this.currentPosition.gX, this.currentPosition.gY, cellToDrop);
            }
        }
        this.heldCell = undefined;
    }

    is_dragging(): boolean
    {
        return this.heldCell !== undefined;
    }

    cancelStep(): void {
        throw new Error("Method not implemented.");
    }

    cellIterator(boundingBox: CellRectBoundary|null): Iterator<GridCell, GridCell|undefined> {
        return verticalGridCellIterator(this, boundingBox);
    }

    forEachInBox(boundingBox: CellRectBoundary, handler: (gu_x: GU, gu_y: GU, cell: FuncCell) => false | void): void {
        let gu_x = boundingBox ? boundingBox.gu_x: 0 as GU,
            gu_y = boundingBox ? boundingBox.gu_y: 0 as GU,
            cellsWide = boundingBox ? boundingBox.gu_cellsWide: GRID_WIDTH,
            cellsHigh = boundingBox ? boundingBox.gu_cellsHigh: GRID_HEIGHT;
        let backgroundCell = FuncCell.forFilledCell();
        let foregroundCell = this.heldCell || backgroundCell;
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

    cellAt(gu_x: GU, gu_y: GU): FuncCell {
        if (gu_x === this.currentPosition.gX && gu_y === this.currentPosition.gY)
        {
            return this.heldCell
        }
        else
        {
            return DEFAULT_CELL
        }
    }

    update(gu_x: number, gu_y: number, cell: FuncCell): void {
        throw new Error("Method not implemented.");
    }

    step(): void {
        this.lastStepPosition = this.currentPosition;
    }

    gridDimensions(): CellRectBoundary {
        return DEFAULT_GRID_DIMENSIONS;
    }

    toJson(): { id: string, className: string, state: any } | null {
        return null;
    }

    loadStateFromJson(version: number, serializedData: string): void {
        throw "DragAndDropGrid dows not support loadStateFromJson";
    }


}