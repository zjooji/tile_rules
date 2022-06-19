import { Cell } from "../cell/Cell";
import { RectCell } from "../cell/RectCell";
import { CellRectBoundary } from "../CellRectBoundary";
import { GU } from "../common";
import { GridModifer } from "../engine/GridModifier";
import { ArrayGrid } from "./ArrayGrid";
import { Grid } from "./Grid";

export class ScreenGrid extends ArrayGrid
{
    constructor(public gu_width: GU,
                public gu_height: GU,
                public layers: Grid[])
    {
        super("screen", gu_width, gu_height, (gX, gY) => new RectCell("white", "white"))
    }

    applyRules(gridModifier: GridModifer): void
    {
        // The intention here is to create a code replacement for the
        // key idea of a layered list of grids
        // which take turns at copying their contents to the screen
        // E.g. Copy data to grid, set a flag to say that the copying is done
        // Once the final grid has copied it's content to the screen
        // The screen itself would draw its contents and set the flag
        // back in a state ready to start the copying process again
        if (gridModifier.applyPosition.length > 0)
        {
            throw "Applying GridModifers to the screen is currently not allowed"
        }
        // Run through the layers in reverse
        // I think this makes sense as stacking more lower layers seems more common
        // behaviour than adding more overlaying layers
        for (let i = this.layers.length - 1; i >= 0; i--)
        {
            let layer = this.layers[i]
            layer.forEachInBox(
                new CellRectBoundary(0 as GU, 0 as GU, this.gu_width, this.gu_height),
                (gu_x: GU, gu_y: GU, cell: Cell) => {
                    this.inactiveGrid[gu_x][gu_y] = cell.clone()
                });
        }
    }
}