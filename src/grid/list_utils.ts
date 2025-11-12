import { COLOR_GREY, GU } from "../constants";
import { FuncCell } from "../cell/FuncCell";
import { ArrayGrid } from "./ArrayGrid";

export let EMPTY_ICON = FuncCell.forImageCell(COLOR_GREY, "outOfBounds")


export function listIndexOf(grid: ArrayGrid, cell: FuncCell): GU
{
    for (let i = 0; i < grid.gu_height; i++)
    {
        if (grid.cellAt(0 as GU, i as GU).contentEquals(cell))
        {
            return i as GU;
        }
    }
    return -1 as GU;
}

export function listInsert(grid: ArrayGrid, cell: FuncCell, atIndex: GU)
{
    if (! (atIndex >= 0 && atIndex < grid.gu_height))
    {
        throw "listInsert atIndex is out of range " + atIndex
    }
    if (! grid.cellAt(0 as GU, grid.gu_height - 1 as GU).contentEquals(EMPTY_ICON))
    {
        throw "listInsert performed on full list"
    }
    for (let i = atIndex; i < grid.gu_height && ! grid.cellAt(0 as GU, i).contentEquals(EMPTY_ICON); i++)
    {
        grid.update(0 as GU, i + 1 as GU, grid.cellAt(0 as GU, i as GU))
    }
    grid.update(0 as GU, atIndex, cell)
}

export function listAppend(grid: ArrayGrid, cell: FuncCell, column: GU = 0 as GU)
{
    for (let i = 0; i < grid.gu_height; i++)
    {
        if (grid.cellAt(column, i as GU).contentEquals(EMPTY_ICON))
        {
            grid.update(column, i as GU, cell);
            return;
        }
    }
    throw "grid is full";
}

export function listDeleteIndex(grid: ArrayGrid, atIndex: GU)
{
    throw "listDeleteIndex not implemented";
    for (let i = 0; i < grid.gu_height; i++)
    {

    }
}