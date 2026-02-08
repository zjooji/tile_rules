import { CellRectBoundary } from "../CellRectBoundary";
import { MouseDownOwner } from "../MouseDownOwner";
import { FuncCell } from "../cell/FuncCell";
import { GridMouseEvent, InteractionOptions, createGrid } from "../common";
import { COLOR_GREY, GU, GridCoordinate } from "../constants";
import { GridModifer } from "../engine/GridModifier";
import { CellFlexContainer } from "../layout/CellFlexContainer";
import { CellFlexDirection, CellFlexElement } from "../layout/CellFlexTypes";
import { CellRuleCanvas } from "../layout/CellRuleCanvas";
import { INamedLayout } from "../layout/INamedLayout";
import { LayoutBinding } from "../layout/LayoutBinding";
import { RuleElement } from "../layout/RuleElement";
import { getLayout } from "../layout/layout_registry";
import { newCellLayoutFromJson } from "../layout/serialization";
import { ArrayGrid } from "./ArrayGrid";
import { Subgrid } from "./Subgrid";
import { addGrid, getSubgridById } from "./GridListGrid";
import { RuleGrid } from "./RuleGrid";
import { listAppend } from "./list_utils";
import { editorGrid } from "../tile_rules";
import { DragAndDropGrid } from "./DragAndDropGrid";

// TODO: if we adjust this we had better have improved handling for running rules as
//       I'm sure if we have 1000 rules we are probably already running very slow
//       with the established setup
export const MAX_RULES: GU = 1000 as GU;

let _ruleContainer = new CellFlexContainer(CellFlexDirection.Column, 'rules');
export function addRuleGrid(ruleGrid: RuleGrid)
{
    console.debug("addRuleGrid");
    listAppend(RuleListGrid.getInstance(), FuncCell.forImageCell(COLOR_GREY, ruleGrid.id));
}

export class RuleListGrid extends ArrayGrid
{
    public backupGrid: FuncCell[][];

    private static instance: RuleListGrid = null;
    private downCoordinate: GridCoordinate|null;

    constructor(public gu_width: GU,
                public gu_height: GU)
    {
        super("ruleListGrid", gu_width, gu_height, (gX, gY) => FuncCell.forImageCell(COLOR_GREY, "outOfBounds"))
        // Register the rule so it can be saved to disk
        addGrid(this, new Subgrid(this, new CellRectBoundary(0 as GU, 0 as GU, gu_width, gu_height)))
        console.info("addGrid called for RuleListGrid")
        this.backupGrid = createGrid(gu_width, gu_height, (gX, gY) => FuncCell.forImageCell(COLOR_GREY, "outOfBounds"))
    }

    public static getInstance(): RuleListGrid
    {
        if (! RuleListGrid.instance)
        {
            RuleListGrid.instance = new RuleListGrid(1 as GU, MAX_RULES);
        }
        return RuleListGrid.instance;
    }

    getRuleGrids(): Array<RuleGrid>
    {
        let ruleGrids: Array<RuleGrid> = [];
        this.forEachInBox(this.gridDimensions(), (gX: GU, gY: GU) => {
            let cell: FuncCell = this.cellAt(gX, gY);
            if (cell.getImageId() === "outOfBounds")
            {
                // exit the loop
                return false;
            }
            let cellGrid: Subgrid = getSubgridById(cell.getImageId());
            if (cellGrid && cellGrid.grid instanceof RuleGrid)
            {
                ruleGrids.push(cellGrid.grid);
            }
        });
        return ruleGrids;
    }

    onMouseMove(coordinate: GridCoordinate): void {
        if (this.downCoordinate !== null && !(coordinate.gX === this.downCoordinate.gX && coordinate.gY === this.downCoordinate.gY))
        {
            if (! DragAndDropGrid.getInstance().is_dragging())
            {
                let downCell = this.cellAt(this.downCoordinate.gX, this.downCoordinate.gY);
                DragAndDropGrid.getInstance().startDrag(downCell);
            }
            this.downCoordinate = null;
        }
    }

    onMouseUp(coordinate: GridCoordinate): void {
        console.debug("GridListGrid.onMouseUp", coordinate)
        if ( this.downCoordinate !== null &&
             coordinate.gX === this.downCoordinate.gX &&
             coordinate.gY === this.downCoordinate.gY &&
             coordinate.gY >= 0 && coordinate.gY < this.gu_height)
        {
            editorGrid.openGridTab(this.cellAt(coordinate.gX, coordinate.gY).getImageId())
        }
        this.downCoordinate = null;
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
        if (gu_x === 0 && gu_y >= 0 && gu_y < this.gu_height &&
            ! this.cellAt(gu_x, gu_y).contentEquals(FuncCell.forImageCell(COLOR_GREY, "outOfBounds")))
        {
            console.debug("GridListGrid.getValidInteractions Click")
            return InteractionOptions.Click;
        }
        console.debug("GridListGrid.getValidInteractions None")
        return InteractionOptions.None
    }

    reorderRuleList(oldRuleId: string, newRuleId: string)
    {
        console.debug("reorderRuleList called")
        let oldRulePosition = -1;
        let newRulePosition = -1;
        if (oldRuleId === newRuleId)
        {
            console.debug("Exiting early as newRuleId === oldRuleId")
            return true;
        }
        console.debug("Continuing with non matching rules", oldRuleId, newRuleId);
        for (let i = 0; i < this.gu_height; i++)
        {
            let activeImageId = this.activeGrid[0][i].getImageId();
            if (activeImageId === "outOfBounds")
            {
                return false;
            }
            else if (activeImageId == oldRuleId)
            {
                oldRulePosition = i;
            }
            else if (activeImageId == newRuleId)
            {
                newRulePosition = i;
            }
            if (oldRulePosition >= 0 && newRulePosition >= 0)
            {
                break;
            }
        }
        console.debug("Reordering positions", oldRulePosition, newRulePosition)
        if (newRulePosition > oldRulePosition && oldRulePosition >= 0)
        {
            let dupsBefore = this.getDuplicateImagesInList()
            if (dupsBefore.size > 0)
            {
                console.error("Found dupsBefore in the activeGrid", oldRulePosition, newRulePosition, dupsBefore, this.activeGrid[0]);
            }
            let oldRuleCell = this.activeGrid[0][oldRulePosition];
            for (let i = oldRulePosition; i < newRulePosition; i++)
            {
                this.activeGrid[0][i] = this.activeGrid[0][i + 1];
            }
            this.activeGrid[0][newRulePosition] = oldRuleCell;
            let dups = this.getDuplicateImagesInList()
            if (dups.size > 0)
            {
                console.error("Found dups in the activeGrid", oldRulePosition, newRulePosition, dups, this.activeGrid[0]);
            }
            return true;
        }
        if (oldRulePosition > newRulePosition && newRulePosition >= 0)
        {
            let dupsBefore = this.getDuplicateImagesInList()
            if (dupsBefore.size > 0)
            {
                console.error("Found dupsBefore in the activeGrid", oldRulePosition, newRulePosition, dupsBefore, this.activeGrid[0]);
            }
            let oldRuleCell = this.activeGrid[0][oldRulePosition];
            for (let i = oldRulePosition; i > newRulePosition; i--)
            {
                this.activeGrid[0][i] = this.activeGrid[0][i - 1];
            }
            this.activeGrid[0][newRulePosition] = oldRuleCell;
            let dups = this.getDuplicateImagesInList()
            if (dups.size > 0)
            {
                console.error("Found dups in the activeGrid", oldRulePosition, newRulePosition, dups, this.activeGrid[0]);
            }
            return true;
        }
        return false;
    }

    getDuplicateImagesInList(): Map<string, Array<number>>
    {
        let imageIndexes: Map<string, Array<number>> = new Map();
        let hasDups = false;
        for (let i = 0; i < this.activeGrid[0].length; i++)
        {
            let cell = this.activeGrid[0][i];
            if (cell.getImageId() === 'outOfBounds')
            {
                break;
            }
            if (imageIndexes.has(cell.getImageId()))
            {
                let indexes = imageIndexes.get(cell.getImageId());
                indexes.push(i);
                hasDups = true;
                break;
            }
            else
            {
                imageIndexes.set(cell.getImageId(), [i]);
            }
        }
        let dupMap: Map<string, Array<number>> = new Map()
        if (hasDups)
        {
            imageIndexes.forEach((value: number[], key: string, map: Map<string, number[]>) => {
                if (value.length > 1)
                {
                    dupMap.set(key, value);
                }
            })
        }
        return dupMap;
    }
}