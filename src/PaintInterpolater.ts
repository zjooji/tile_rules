import { RectCell } from "./cell/RectCell";
import { CellRectBoundary } from "./CellRectBoundary";
import { GridCoordinate, px_cellWidth, px_cellHeight, GU, PX } from "./common";
import { Grid } from "./grid/Grid";
import { CanvasCoordinate, getEventCanvasCoordinate, screenGrid, getScreenGridCoordinate, convCanvasToScreenGrid } from './tile_rules'

export class PaintInterpolater
{
    px_lastPaintLocation: CanvasCoordinate | undefined = undefined;

    paintTo(e: MouseEvent, gridToChange: Grid, gridBoundary: CellRectBoundary)
    {
        let px_endPaintCoordinate = getEventCanvasCoordinate(e)
        console.debug(`paintTo(${this.px_lastPaintLocation ? this.px_lastPaintLocation.cX + ", " + this.px_lastPaintLocation.cY : this.px_lastPaintLocation}) - (${px_endPaintCoordinate.cX}, ${px_endPaintCoordinate.cY})`)
        let gu_endPaintCoordinate = gridBoundary.relativeGridCoordinate(px_endPaintCoordinate)
        // Try and interpolate from the last paint location to this one
        // so that there aren't any unnatural gaps in the painting process
        if (this.px_lastPaintLocation !== undefined)
        {
            // Remember the last paint location, good for debugging so we can be
            // certain on what our last paint location is even after we mouse up
            let px_localLastPaintLocation = this.px_lastPaintLocation;
            //interpolate from the last painted pixel
            let gu_lastPaintCoordinate = gridBoundary.relativeGridCoordinate(px_localLastPaintLocation);
            let gu_endPaintCoordinate = gridBoundary.relativeGridCoordinate(px_endPaintCoordinate);
            let xDirection = 0;
            if (gu_endPaintCoordinate.gX < gu_lastPaintCoordinate.gX)
            {
                xDirection = -1;
            }
            else if (gu_endPaintCoordinate.gX > gu_lastPaintCoordinate.gX)
            {
                xDirection = 1;
            }
            let yDirection = 0;
            if (gu_endPaintCoordinate.gY < gu_lastPaintCoordinate.gY)
            {
                yDirection = -1;
            }
            else if (gu_endPaintCoordinate.gY > gu_lastPaintCoordinate.gY)
            {
                yDirection = 1;
            }
            let gu_currentPaintCoordinate = {
                gX: gu_lastPaintCoordinate.gX,
                gY: gu_lastPaintCoordinate.gY
            }
            let totalXSteps = ((gu_endPaintCoordinate.gX - gu_currentPaintCoordinate.gX) * xDirection) as GU
            let totalYSteps = ((gu_endPaintCoordinate.gY - gu_currentPaintCoordinate.gY) * yDirection) as GU
            if (totalXSteps === 0 && totalYSteps === 0)
            {
                // Nothing to do, the last location will be recorded
                // and current cell painted as part of the exit
            }
            else if (totalYSteps === 0)
            {
                // Then we have a straight left/right scenario
                for (let gu_x = 1 as GU; gu_x < totalXSteps; gu_x++)
                {
                    gu_currentPaintCoordinate.gX = (gu_currentPaintCoordinate.gX + xDirection) as GU
                    this.paintCell(e, gu_currentPaintCoordinate, gridToChange)
                }
            }
            else if (totalXSteps === 0)
            {
                // Then we have a straight up/down scenario
                for (let gu_y = 1 as GU; gu_y < totalYSteps; gu_y++)
                {
                    gu_currentPaintCoordinate.gY = (gu_currentPaintCoordinate.gY + yDirection) as GU
                    this.paintCell(e, gu_currentPaintCoordinate, gridToChange)
                }
            }
            else
            {
                // We have some combination of 2 dimensional movement
                // we can use grid intersections to guide us on which cells to colour
                // Get the coeffiecents for the line between the start and stop point
                // y = mx + b
                // Gradient m
                let m = (px_endPaintCoordinate.cY - px_localLastPaintLocation.cY) / (px_endPaintCoordinate.cX - px_localLastPaintLocation.cX)

                // Offset b = y - mx
                let b = px_endPaintCoordinate.cY - (m * px_endPaintCoordinate.cX);
                let px_xStepSize = px_cellWidth - (px_localLastPaintLocation.cX % px_cellWidth)
                if (xDirection < 0)
                {
                    px_xStepSize = ((px_localLastPaintLocation.cX + 1) % px_cellWidth) * xDirection
                    // If we are already at the start of a cell, just step back a single pixel
                    // and you are in the previous grid
                    px_xStepSize = px_xStepSize || px_cellWidth * xDirection;
                }

                let px_yStepSize = px_cellHeight - (px_localLastPaintLocation.cY % px_cellHeight)
                if (yDirection < 0)
                {
                    px_yStepSize = ((px_localLastPaintLocation.cY + 1) % px_cellHeight) * yDirection
                    px_yStepSize = px_yStepSize || px_cellHeight * yDirection
                }

                let c = yDirection > 0 ? px_cellHeight - (px_localLastPaintLocation.cY % px_cellHeight)
                                                  : (px_localLastPaintLocation.cY % px_cellHeight - 1) * -1;
                px_yStepSize = px_yStepSize || (px_cellHeight * yDirection)

                let px_currentPaintCoordinate = {
                    cX: px_localLastPaintLocation.cX,
                    cY: px_localLastPaintLocation.cY
                }
                let xSteps = 0, ySteps = 0, prevTotalSteps = -1, currentTotalSteps = 0;
                console.debug(`painting total steps (${totalXSteps}, ${totalYSteps})`)
                while (xSteps < totalXSteps || ySteps < totalYSteps)
                {
                    if (prevTotalSteps === currentTotalSteps)
                    {
                        console.warn("Exiting paint early because interpolation was stuck");
                        break;
                    }
                    // Slowly take steps, x first, y next failing those
                    // step y and x at the same time
                    // checking for intersections after each step
                    let px_xAtNextIntersect = Math.round(
                        ((px_currentPaintCoordinate.cY + px_yStepSize) - b) / m
                    ) * xDirection;
                    let px_yAtNextIntersect = Math.round(
                        (m * (px_currentPaintCoordinate.cX + px_xStepSize) + b)
                    ) * yDirection
                    if (px_xAtNextIntersect === (px_currentPaintCoordinate.cX + px_xStepSize) * xDirection &&
                        px_yAtNextIntersect === (px_currentPaintCoordinate.cY + px_yStepSize) * yDirection)
                    {
                        px_currentPaintCoordinate.cX = (px_currentPaintCoordinate.cX + px_xStepSize) as PX;
                        px_xStepSize = px_cellWidth * xDirection;
                        px_currentPaintCoordinate.cY = (px_currentPaintCoordinate.cY + px_yStepSize) as PX;
                        px_yStepSize = px_cellHeight * yDirection;
                        this.paintCell(e, gridBoundary.relativeGridCoordinate(px_currentPaintCoordinate), gridToChange);
                        xSteps++;
                        ySteps++;

                    }
                    if (xSteps < totalXSteps)
                    {
                        // x = (y - b) / m
                        while (xSteps < totalXSteps &&
                               px_xAtNextIntersect >= (px_currentPaintCoordinate.cX + px_xStepSize) * xDirection)
                        {
                            px_currentPaintCoordinate.cX = (px_currentPaintCoordinate.cX + px_xStepSize) as PX
                            px_xStepSize = px_cellWidth * xDirection;
                            this.paintCell(e, gridBoundary.relativeGridCoordinate(px_currentPaintCoordinate), gridToChange);
                            xSteps++;
                        }
                    }
                    if (ySteps < totalYSteps)
                    {
                        // y = mx + b
                        while (ySteps < totalYSteps &&
                               px_yAtNextIntersect >= (px_currentPaintCoordinate.cY + px_yStepSize) * yDirection)
                        {
                            px_currentPaintCoordinate.cY = (px_currentPaintCoordinate.cY + px_yStepSize) as PX
                            px_yStepSize = px_cellHeight * yDirection;
                            this.paintCell(e, gridBoundary.relativeGridCoordinate(px_currentPaintCoordinate), gridToChange);
                            ySteps++;
                        }
                    }
                    prevTotalSteps = currentTotalSteps;
                    currentTotalSteps = xSteps + ySteps;
                }
            }
        }
        this.paintCell(e, gu_endPaintCoordinate, gridToChange)
        this.px_lastPaintLocation = px_endPaintCoordinate;
    }

    paintCell(e: MouseEvent, paintCoordinate: GridCoordinate, gridToChange: Grid)
    {
        console.debug(`paintCell(${paintCoordinate.gX}, ${paintCoordinate.gY})`)
        let mouseMappings = screenGrid.activeGridLayouts["mouseMappings"].bindingBoundary;
        let toolOptions = screenGrid.activeGridLayouts["toolOptions"].bindingBoundary;
        let drawType: 'fillColour' | 'borderColour' = 'fillColour';
        var cellUnderMouse = gridToChange.cellAt(paintCoordinate.gX, paintCoordinate.gY) as any
        if (cellUnderMouse.borderColour == undefined)
        {
            console.error("What kind of cell am I painting on?");
            return;
        }
        let pressedButton = (
            e.buttons === 1 ? 1 as GU:
            e.buttons === 2 ? 3 as GU:
            e.buttons === 4 ? 2 as GU:
            null
        );
        //let chosenColour: string = (mouseMappings.cellFrom(screenGrid, pressedButton, 0) as RectCell).fillColour;
        let cellToDraw = mouseMappings.cellFrom(screenGrid, pressedButton, 0 as GU) as any
        if (!cellToDraw.borderColour)
        {
            console.error("What kind of cell am I using to paint with?", cellToDraw)
            return;
        }
        if (mouseMappings.cellFrom(screenGrid, 0 as GU, 0 as GU).contentEquals(toolOptions.cellFrom(screenGrid, 0 as GU, 0 as GU))) {
            cellToDraw = cellToDraw.clone()
            cellToDraw.borderColour = cellUnderMouse.borderColour;
            gridToChange.update(paintCoordinate.gX, paintCoordinate.gY, cellToDraw)
        }
        else if (mouseMappings.cellFrom(screenGrid, 0 as GU, 0 as GU).contentEquals(toolOptions.cellFrom(screenGrid, 1 as GU, 0 as GU))) {
            // We are drawing the border so just take the border from the cellToDraw
            // and apply it to the cell under the mouse
            let cellWithChangedBorder = cellUnderMouse.clone();
            if (cellToDraw instanceof RectCell)
            {
                cellWithChangedBorder.borderColour = cellToDraw.fillColour
            }
            else
            {
                console.log("Not updating because the pallete isn't set to a RectCell")
            }
            gridToChange.update(paintCoordinate.gX, paintCoordinate.gY, cellWithChangedBorder);
        }
        else {
            throw "I dunno this tool"
        }
    }

    paintStop()
    {
        console.debug("paintStop")
        this.px_lastPaintLocation = undefined;
    }

}