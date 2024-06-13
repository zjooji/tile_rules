import { CellRectBoundary } from "../CellRectBoundary";
import { GU } from "../constants";
import { Grid } from "./Grid";
import { Subgrid } from "./Subgrid";

let subgridLookup: {[index: string]: Subgrid} = {}
export const MAIN_GRID_HEIGHT: GU = 37 as GU;
export const MAIN_GRID_WIDTH: GU = 35 as GU;

export function addGrid(grid: Grid, subgrid: Subgrid | undefined = undefined)
{
    if (subgrid === undefined)
    {
        subgrid = new Subgrid(grid, new CellRectBoundary(0 as GU, 0 as GU, MAIN_GRID_WIDTH, MAIN_GRID_HEIGHT));
    }
    subgridLookup[grid.id] = subgrid;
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