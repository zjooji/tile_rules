import { CellRectBoundary } from "../CellRectBoundary";
import { Cell } from "../cell/Cell";
import { Subgrid } from "./Subgrid";
import { MatchResult } from "../engine/MatchResult";
import { GridModifer } from "../engine/GridModifier";
import { GU } from "../common";

export interface Grid
{
    id: string;
    matches(ruleSubgrids: Subgrid[]): MatchResult[];
    applyRules(gridModifiers: GridModifer[]): void;
    cancelStep(): void;
    //forEach(handler: (gX: number, gY: number, cell: Cell) => void|false, boundingBox: CellRectBoundary|undefined): void;
    forEachInBox(boundingBox: CellRectBoundary|null, handler: (gu_x: GU, gu_y: GU, cell: Cell) => void|false): void;
    cellAt(gu_x: GU, gu_y: GU): Cell;
    // TODO: Once the implementation for a paint grid and proper rules has been completed
    //       this should be removed. Don't rely on it for anything fundamental
    update(gu_x: number, gu_y: number, cell: Cell): void;
    //initialStep(): void
    // Important for processing things like function calls as doing it after applying all
    // rules is could have issues when a rule requires writing to two grids
    // but one of them fails. If this grid was calling a function for sending
    // network packets you wouldn't want the send to have occurred so the send would happen
    // here after we know everything worked
    step(): void;
}