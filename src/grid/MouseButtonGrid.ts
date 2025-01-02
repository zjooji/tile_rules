import { FuncCell } from "../cell/FuncCell";
import { GridModifer } from "../engine/GridModifier";
import { BinaryGrid, BINARY_OFF_CELL, BINARY_ON_CELL } from "./BinaryGrid";

document.addEventListener("mousedown", (ev: MouseEvent) => {
    for (let buttonIndex in MouseButtonGrid.mouseButtonGrids)
    {
        let buttonGrid = MouseButtonGrid.mouseButtonGrids[buttonIndex];
        let buttonPow = Math.pow(2, buttonGrid.buttonNumber - 1);
        if (buttonPow & ev.buttons)
        {
            buttonGrid.setButtonDown()
        }
    }
});

document.addEventListener("mouseup", (ev: MouseEvent) => {
    console.debug("MouseButtonGrid.mouseup", ev);
    for (let buttonIndex in MouseButtonGrid.mouseButtonGrids)
    {
        let buttonGrid = MouseButtonGrid.mouseButtonGrids[buttonIndex];
        let buttonPow = Math.pow(2, buttonGrid.buttonNumber - 1);
        if (! (buttonPow & ev.buttons))
        {
            buttonGrid.setButtonUp()
        }
    }
});

export class MouseButtonGrid extends BinaryGrid
{
    static mouseButtonGrids: {[buttonNumber: number]: MouseButtonGrid} = {};

    lastStepState: undefined | FuncCell = undefined;
    gridValue: FuncCell = BINARY_OFF_CELL;
    id: string;

    private constructor(public buttonNumber: number)
    {
        super(`mouseButton${buttonNumber}`);
        console.log("Setting up MouseButtonGrid for buttonNumber " + buttonNumber)
        console.log(this.id)
        this.setButtonUp();
    }

    static getButtonDownGridFor(buttonNumber: number): MouseButtonGrid
    {
        let existingGrid = MouseButtonGrid.mouseButtonGrids[buttonNumber]
        if (existingGrid === undefined)
        {
            existingGrid = new MouseButtonGrid(buttonNumber);
            MouseButtonGrid.mouseButtonGrids[buttonNumber] = existingGrid;
        }
        return existingGrid;
    }

    setButtonDown()
    {
        this.gridValue = BINARY_ON_CELL;
    }

    setButtonUp()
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

    update(gu_x: number, gu_y: number, cell: FuncCell): void {
        throw new Error("Method not implemented.");
    }

    step(): void {
        this.lastStepState = this.gridValue;
    }

    serialized(): string|null {
        return null;
    }

    loadStateFromJson(version: number, jsonData: any): void {
        throw "MouseButtonGrid state does not support loadStateFromJson"
    }

    toJson(): { id: string, className: string, state: any; } | null {
        return null;
    }

}