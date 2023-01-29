import { Cell } from "../cell/Cell";
import { IconCell } from "../cell/IconCell";
import { GridModifer } from "../engine/GridModifier";
import { BinaryGrid, BINARY_OFF_CELL, BINARY_ON_CELL } from "./BinaryGrid";

let keyDownGrids: {[keyIndex: string]: SingleKeyDownGrid} = {};

document.addEventListener("keydown", (ev: KeyboardEvent) => {
    let existingGrid = keyDownGrids[ev.key]
    if (existingGrid !== undefined)
    {
        existingGrid.setKeyDown();
    }
});

document.addEventListener("keyup", (ev: KeyboardEvent) => {
    let existingGrid = keyDownGrids[ev.key]
    if (existingGrid !== undefined)
    {
        existingGrid.setKeyUp();
    }
});

export class SingleKeyDownGrid extends BinaryGrid
{
    lastStepState: undefined | Cell = undefined;
    gridValue: Cell = BINARY_OFF_CELL;
    id: string;

    private constructor(public key: string)
    {
        super(`${key}Key`);
        console.log("Setting up the grid with key " + key)
        console.log(this.id)
    }

    static getKeyDownGridFor(key: string): SingleKeyDownGrid
    {
        let existingGrid = keyDownGrids[key]
        if (existingGrid === undefined)
        {
            existingGrid = new SingleKeyDownGrid(key);
            keyDownGrids[key] = existingGrid;
        }
        return existingGrid;
    }

    setKeyDown()
    {
        this.gridValue = BINARY_ON_CELL;
    }

    setKeyUp()
    {
        this.gridValue = BINARY_OFF_CELL;
    }

    applyRules(gridModifiers: GridModifer[]): void {
        if (gridModifiers.length > 0)
        {
            throw new Error("Unable to update single key grid.");
        }
    }

    cancelStep(): void {
        throw new Error("Method not implemented.");
    }

    update(gu_x: number, gu_y: number, cell: Cell): void {
        throw new Error("Method not implemented.");
    }

    step(): void {
        this.lastStepState = this.gridValue;
    }

    serialized(): string|null {
        return null;
    }

    loadStateFromJson(version: number, jsonData: any): void {
        throw "SingleKeyDownGrid state does not support loadStateFromJson"
    }

    toJson(): { id: string, className: string, state: any; } | null {
        return null;
    }

}