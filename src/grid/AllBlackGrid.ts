import { FuncCell } from "../cell/FuncCell";
import { COLOR_GREY } from "../constants";
import { GridModifer } from "../engine/GridModifier";
import { BinaryGrid } from "./BinaryGrid";

export class AllBlackGrid extends BinaryGrid
{
    gridValue: FuncCell;
    private static instance: AllBlackGrid = null;

    private constructor()
    {
        super("allBlackGrid");
        this.gridValue = FuncCell.forFilledCell(COLOR_GREY, "black");
    }

    public static getInstance(): AllBlackGrid
    {
        if (! AllBlackGrid.instance)
        {
            AllBlackGrid.instance = new AllBlackGrid();
        }
        return AllBlackGrid.instance;
    }

    applyRules(gridModifiers: GridModifer[]): void {
    }

    cancelStep(): void {
    }

    update(gu_x: number, gu_y: number, cell: FuncCell): void {
        console.error("update AllBlackGrid not supported")
    }

    step(): void {
    }

    toJson(): { id: string; className: string; state: any; } {
        return null;
    }

    loadStateFromJson(version: number, jsonData: any): void {
    }

}