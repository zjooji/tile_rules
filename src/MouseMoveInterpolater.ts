import { CellRectBoundary } from "./CellRectBoundary";
import { FuncCell } from "./cell/FuncCell";
import { GridCoordinate, px_cellWidth, px_cellHeight, GU, PX } from "./constants";
import { Grid } from "./grid/Grid";
import { CanvasCoordinate, getEventCanvasCoordinate, editorGrid, getEditorGridCoordinate, convCanvasToEditorGrid } from './tile_rules'

export class MouseMoveInterpolater
{
    px_prevCursorLocation: CanvasCoordinate | undefined = undefined;

    interpolateMoveEvent(e: MouseEvent, gridBoundary: CellRectBoundary, moveEventHandler: (gu_coordinate: GridCoordinate|null) => void)
    {
        let px_cursorLocation = getEventCanvasCoordinate(e);
        if (this.px_prevCursorLocation !== undefined)
        {
            let interpolatedPoints = this.interpolate(this.px_prevCursorLocation, px_cursorLocation, gridBoundary);
            for (let gu_coordinate of interpolatedPoints)
            {
                moveEventHandler(gu_coordinate);
            }
        }
        this.px_prevCursorLocation = px_cursorLocation;
    }

    interpolate(fromPxPoint: CanvasCoordinate, toPxPoint: CanvasCoordinate, gridBoundary: CellRectBoundary): Array<GridCoordinate|null>
    {
        //console.debug(`interpolate(${fromPxPoint.cX + ", " + fromPxPoint.cY}) - (${toPxPoint.cX}, ${toPxPoint.cY})`)
        let toGuPoint = gridBoundary.relativeGridCoordinate(toPxPoint);
        let fromGuPoint = gridBoundary.relativeGridCoordinate(fromPxPoint);
        let xDirection = 0;
        if (fromGuPoint === null && toGuPoint === null)
        {
            return [];
        }
        if (fromGuPoint === null)
        {
            return [toGuPoint];
        }
        if (toGuPoint === null)
        {
            return [fromGuPoint];
        }

        if (toGuPoint.gX < fromGuPoint.gX)
        {
            xDirection = -1;
        }
        else if (toGuPoint.gX > fromGuPoint.gX)
        {
            xDirection = 1;
        }
        let yDirection = 0;
        if (toGuPoint.gY < fromGuPoint.gY)
        {
            yDirection = -1;
        }
        else if (toGuPoint.gY > fromGuPoint.gY)
        {
            yDirection = 1;
        }
        let stepGuPoint = {
            gX: fromGuPoint.gX,
            gY: fromGuPoint.gY
        }
        let interpolatedGuPoints: Array<GridCoordinate> = [fromGuPoint];
        let totalXSteps = ((toGuPoint.gX - stepGuPoint.gX) * xDirection) as GU
        let totalYSteps = ((toGuPoint.gY - stepGuPoint.gY) * yDirection) as GU
        if (totalXSteps === 0 && totalYSteps === 0)
        {
            // Nothing to do, the last location will be recorded
            // and current cell painted as part of the exit
            return interpolatedGuPoints;
        }

        if (totalYSteps === 0)
        {
            // Then we have a straight left/right scenario
            for (let gu_x = 0 as GU; gu_x < totalXSteps; gu_x++)
            {
                stepGuPoint.gX = (stepGuPoint.gX + xDirection) as GU;
                interpolatedGuPoints.push({gX: stepGuPoint.gX, gY: stepGuPoint.gY});
            }
            if (stepGuPoint.gX !== toGuPoint.gX)
            {
                console.warn("End stepGuPoint.gX  it not the same as toGuPoint.gX", stepGuPoint.gX, toGuPoint.gX);
            }
        }
        else if (totalXSteps === 0)
        {
            // Then we have a straight up/down scenario
            for (let gu_y = 0 as GU; gu_y < totalYSteps; gu_y++)
            {
                stepGuPoint.gY = (stepGuPoint.gY + yDirection) as GU
                interpolatedGuPoints.push({gX: stepGuPoint.gX, gY: stepGuPoint.gY});
            }
            if (stepGuPoint.gY !== toGuPoint.gY)
            {
                console.warn("End stepGuPoint.gY is not the same as toGuPoint.gY", stepGuPoint.gY, toGuPoint.gY);
            }
        }
        else
        {
            // We have some combination of 2 dimensional movement
            // we can use grid intersections to guide us on which cells to colour
            // Get the coeffiecents for the line between the start and stop point
            // y = mx + b
            // Gradient m
            let m = (toPxPoint.cY - fromPxPoint.cY) / (toPxPoint.cX - fromPxPoint.cX)

            // Offset b = y - mx
            let b = toPxPoint.cY - (m * toPxPoint.cX);
            let px_xStepSize = px_cellWidth - (fromPxPoint.cX % px_cellWidth)
            if (xDirection < 0)
            {
                px_xStepSize = ((fromPxPoint.cX + 1) % px_cellWidth) * xDirection
                // If we are already at the start of a cell, just step back a single pixel
                // and you are in the previous grid
                px_xStepSize = px_xStepSize || px_cellWidth * xDirection;
            }

            let px_yStepSize = px_cellHeight - (fromPxPoint.cY % px_cellHeight)
            if (yDirection < 0)
            {
                px_yStepSize = ((fromPxPoint.cY + 1) % px_cellHeight) * yDirection
                px_yStepSize = px_yStepSize || px_cellHeight * yDirection
            }

            let c = yDirection > 0 ? px_cellHeight - (fromPxPoint.cY % px_cellHeight)
                                                : (fromPxPoint.cY % px_cellHeight - 1) * -1;
            px_yStepSize = px_yStepSize || (px_cellHeight * yDirection)

            let stepPxPoint = {
                cX: fromPxPoint.cX,
                cY: fromPxPoint.cY
            }
            let xSteps = 0, ySteps = 0, prevTotalSteps = -1, currentTotalSteps = 0;
            //console.debug(`painting total steps (${totalXSteps}, ${totalYSteps})`)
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
                    ((stepPxPoint.cY + px_yStepSize) - b) / m
                ) * xDirection;
                let px_yAtNextIntersect = Math.round(
                    (m * (stepPxPoint.cX + px_xStepSize) + b)
                ) * yDirection
                if (px_xAtNextIntersect === (stepPxPoint.cX + px_xStepSize) * xDirection &&
                    px_yAtNextIntersect === (stepPxPoint.cY + px_yStepSize) * yDirection)
                {
                    stepPxPoint.cX = (stepPxPoint.cX + px_xStepSize) as PX;
                    px_xStepSize = px_cellWidth * xDirection;
                    stepPxPoint.cY = (stepPxPoint.cY + px_yStepSize) as PX;
                    px_yStepSize = px_cellHeight * yDirection;
                    interpolatedGuPoints.push(gridBoundary.relativeGridCoordinate(stepPxPoint));
                    xSteps++;
                    ySteps++;

                }
                if (xSteps < totalXSteps)
                {
                    // x = (y - b) / m
                    while (xSteps < totalXSteps &&
                            px_xAtNextIntersect >= (stepPxPoint.cX + px_xStepSize) * xDirection)
                    {
                        stepPxPoint.cX = (stepPxPoint.cX + px_xStepSize) as PX
                        px_xStepSize = px_cellWidth * xDirection;
                        interpolatedGuPoints.push(gridBoundary.relativeGridCoordinate(stepPxPoint));
                        xSteps++;
                    }
                }
                if (ySteps < totalYSteps)
                {
                    // y = mx + b
                    while (ySteps < totalYSteps &&
                            px_yAtNextIntersect >= (stepPxPoint.cY + px_yStepSize) * yDirection)
                    {
                        stepPxPoint.cY = (stepPxPoint.cY + px_yStepSize) as PX
                        px_yStepSize = px_cellHeight * yDirection;
                        interpolatedGuPoints.push(gridBoundary.relativeGridCoordinate(stepPxPoint));
                        ySteps++;
                    }
                }
                prevTotalSteps = currentTotalSteps;
                currentTotalSteps = xSteps + ySteps;
            }
        }
        return interpolatedGuPoints
    }

}