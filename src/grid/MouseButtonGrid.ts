import { FuncCell } from "../cell/FuncCell";
import { GridModifer } from "../engine/GridModifier";
import { BinaryGrid, BINARY_OFF_CELL, BINARY_ON_CELL } from "./BinaryGrid";

document.addEventListener("mousedown", (ev: MouseEvent) => {
    console.debug("MouseButtonGrid.mousedown", ev);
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
    // We cap out the number of swaps remembered in case the frames really get
    // behind the actual events at some point it's probably just best to forget the user
    // interactions so the UI can catch up
    static readonly MAX_SWAP_COUNT = 4;

    lastStepState: undefined | FuncCell = undefined;
    stateSwappedCount = 0;
    currentButtonState: undefined | FuncCell = BINARY_OFF_CELL;
    gridValue: FuncCell = BINARY_OFF_CELL;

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
        console.debug("setButtonDown", this.id, this);
        if (this.currentButtonState !== BINARY_ON_CELL)
        {
            this.currentButtonState = BINARY_ON_CELL;
            this.stateSwappedCount += 1;
            if (this.stateSwappedCount > MouseButtonGrid.MAX_SWAP_COUNT)
            {
                console.debug("dropping setButtonDown change", this.stateSwappedCount)
                this.stateSwappedCount = MouseButtonGrid.MAX_SWAP_COUNT - 1;
            }
        }
    }

    setButtonUp()
    {
        console.debug("setButtonUp", this.id, this);
        if (this.currentButtonState !== BINARY_OFF_CELL)
        {
            this.currentButtonState = BINARY_OFF_CELL;
            this.stateSwappedCount += 1;
            if (this.stateSwappedCount > MouseButtonGrid.MAX_SWAP_COUNT)
            {
                console.debug("dropping setButtonUp change", this.stateSwappedCount)
                this.stateSwappedCount = MouseButtonGrid.MAX_SWAP_COUNT - 1;
            }
        }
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
        if (this.stateSwappedCount > 0)
        {
            this.stateSwappedCount -= 1;
            if (this.gridValue === BINARY_OFF_CELL)
            {
                this.gridValue = BINARY_ON_CELL;
            }
            else
            {
                this.gridValue = BINARY_OFF_CELL;
            }
        }
        else
        {
            // Shouldn't happen but it makes typescript happy
            if  (this.currentButtonState === undefined)
            {
                console.error("currentButtonState is undefined", this.currentButtonState);
                this.currentButtonState = BINARY_OFF_CELL;
            }
            this.gridValue = this.currentButtonState;
        }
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