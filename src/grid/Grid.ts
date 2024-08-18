import { GU } from '../constants'
import { CellRectBoundary } from "../CellRectBoundary";
import { FuncCell } from "../cell/FuncCell";
import { GridModifer } from "../engine/GridModifier";
import { GridCell, MatchIterator } from "./utils";
import { MatchDefinition } from "../engine/MatchDefinition";
import { InteractionOptions } from '../common';
import { MouseDownOwner } from '../MouseDownOwner';

export interface Grid
{
    id: string;
    matches(ruleDefinitions: MatchDefinition[]): Array<() => MatchIterator>;
    applyRules(gridModifiers: GridModifer[]): void;
    cancelStep(): void;
    forEachInBox(boundingBox: CellRectBoundary|null, handler: (gu_x: GU, gu_y: GU, cell: FuncCell) => void|false): void;
    cellIterator(boundingBox: CellRectBoundary|null): Iterator<GridCell, GridCell|undefined>
    cellAt(gu_x: GU, gu_y: GU): FuncCell;
    // TODO: Once the implementation for a paint grid and proper rules has been completed
    //       this should be removed. Don't rely on it for anything fundamental
    update(gu_x: number, gu_y: number, cell: FuncCell): void;

    onMouseDown(gu_x: GU, gu_y: GU): MouseDownOwner|null;
    // Important for processing things like function calls as doing it after applying all
    // rules is could have issues when a rule requires writing to two grids
    // but one of them fails. If this grid was calling a function for sending
    // network packets you wouldn't want the send to have occurred so the send would happen
    // here after we know everything worked
    step(): void;
    toJson(): {id: string, className: string, state: any} | null;
    // Note: the return void is because all actual grids are effectively singletons
    // so loading a grid doesn't create an instance it loads the existing grid into one
    loadStateFromJson(version: number, jsonState: any): void;
    gridDimensions(): CellRectBoundary;
    getValidInteractions(gu: GU, gu_y: GU): InteractionOptions
}