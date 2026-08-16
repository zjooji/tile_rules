import { CellRectBoundary } from "../CellRectBoundary";
import { GridCoordinate, GRID_HEIGHT, GRID_WIDTH, GU } from "../constants";
import { DEFAULT_CELL, ACTIVE_CELL, findMatches, DEFAULT_GRID_DIMENSIONS, InteractionOptions } from "../common";
import { FuncCell } from "../cell/FuncCell";
import { GridModifer } from "../engine/GridModifier";
import { MatchResult } from "../engine/MatchResult";
import { Grid } from "./Grid";
import { getEditorGridCoordinate, editorGrid, CanvasCoordinate, convCanvasToEditorGrid, getEventCanvasCoordinate } from "../tile_rules";
import { GridCell, MatchIterator, matchResultArrayIterator, verticalGridCellIterator, wrapIteratorSource } from "./utils";
import { MatchComparer, MatchDefinition } from "../engine/MatchDefinition";
import { MouseDownOwner } from "../MouseDownOwner";
import { MouseMoveInterpolater } from "../MouseMoveInterpolater";
import { ArrayGrid } from "./ArrayGrid";

let next: () => MatchResult|undefined;

export class MouseInterpolateGrid extends ArrayGrid
{

    static instance?: MouseInterpolateGrid;

    mouseMoveHandler: (mouseEvent: MouseEvent) => void
    interpolator: MouseMoveInterpolater;
    px_currentPosition: CanvasCoordinate = undefined;
    px_previousPosition: CanvasCoordinate = undefined;

    px_lastStepPosition: CanvasCoordinate = undefined;

    nextActiveCoordinates: Array<GridCoordinate> = new Array(20);
    nextActiveIndex: number = 0;

    private constructor()
    {
        super("mouseInterpolate", GRID_WIDTH, GRID_HEIGHT, (gu_x: GU, gu_y: GU) => DEFAULT_CELL)
        this.interpolator = new MouseMoveInterpolater();
        let self = this;
        this.mouseMoveHandler = function(mouseEvent: MouseEvent) {
            self.px_previousPosition = self.px_currentPosition;
            self.px_currentPosition = getEventCanvasCoordinate(mouseEvent);
            if (self.px_previousPosition === undefined || self.px_currentPosition === undefined)
            {
                let gx_currentPosition = getEditorGridCoordinate(mouseEvent);
                self.activeGrid[gx_currentPosition.gX][gx_currentPosition.gY] = ACTIVE_CELL;
            }
            else
            {
                let interpolations = self.interpolator.interpolate(self.px_previousPosition, self.px_currentPosition, self.gridDimensions());
                for (let i = 0; i < interpolations.length; i++)
                {
                    let interpolatedPosition = interpolations[i];
                    if (interpolatedPosition)
                    {
                        if (self.nextActiveIndex < self.nextActiveCoordinates.length)
                        {
                            self.nextActiveCoordinates[self.nextActiveIndex] = interpolatedPosition;
                        }
                        else
                        {
                            self.nextActiveCoordinates.push(interpolatedPosition);
                        }
                        self.nextActiveIndex += 1;
                        self.inactiveGrid[interpolatedPosition.gX][interpolatedPosition.gY] = ACTIVE_CELL;
                    }
                }
            }
        }
        document.addEventListener("mousemove", this.mouseMoveHandler);
    }

    public nextActiveCellIterator(): () => MatchIterator
    {
        return () => {
            let self = this;
            return {
                returnIndex: 0,
                next: function(): {value: MatchResult, done: false} | {value: undefined, done: true} {
                    if (this.returnIndex < self.nextActiveIndex)
                    {
                        let coord = self.nextActiveCoordinates[this.returnIndex];
                        this.returnIndex += 1;
                        return {
                            value: {
                                index: this.returnIndex,
                                gX: coord.gX,
                                gY: coord.gY
                            },
                            done: false,
                        };
                    }
                    else
                    {
                        return {
                            value: undefined,
                            done: true
                        }
                    }
                },
                expectedMatches: function() {
                    return self.nextActiveIndex;
                }
            }
        };
    }

    public static getInstance(): MouseInterpolateGrid
    {
        if (! MouseInterpolateGrid.instance)
        {
            MouseInterpolateGrid.instance = new MouseInterpolateGrid()
        }
        return MouseInterpolateGrid.instance;
    }

    prepareInactiveGridForNextStep()
    {
        // We clear out all of the cells
        for (let gX = 0; gX < this.gu_width; gX++)
        {
            for (let gY = 0; gY < this.gu_height; gY++)
            {
                this.inactiveGrid[gX][gY] = DEFAULT_CELL;
            }
        }
        for (let i = 0; i < this.nextActiveCoordinates.length; i++)
        {
            if (this.nextActiveCoordinates[i] === undefined)
            {
                break;
            }
            this.nextActiveCoordinates[i] = undefined;
        }
        this.nextActiveIndex = 0;
        if (this.px_currentPosition)
        {
            // And just set the current mouse position to active
            let gx_currentPosition = convCanvasToEditorGrid(this.px_currentPosition);
            if (gx_currentPosition)
            {
                this.nextActiveCoordinates[this.nextActiveIndex] = gx_currentPosition;
                this.nextActiveIndex = 1
                this.inactiveGrid[gx_currentPosition.gX][gx_currentPosition.gY] = ACTIVE_CELL
            }
        }
    }

    ///*
    matches(matchDefinitions: MatchDefinition[]): (() => MatchIterator)[] {
        let matches = findMatches(this, matchDefinitions, undefined, this.gridDimensions());
        // Overwrite any simple active rule matches with a simple iterator should be faster
        for (let i = 0; i < matchDefinitions.length; i++)
        {
            let matchDef = matchDefinitions[i];
            if (matchDef.gu_cellsHigh == 1 && matchDef.gu_cellsHigh == 1 && matchDef.definitionArray[0][0](ACTIVE_CELL))
            {
                matches[i] = this.nextActiveCellIterator();
            }
        }
        for (let i = 0; i < matches.length; i++)
        {
            // HACK: make the output of matches align
            //       with the placement of the canvas for now
            //       should probably invert this and have array grids
            //       pretend they are shifted to the location to the place they are
            //       displayed as this means there's no need for a user
            //       to do grid alignment unless they are doing the display
            //       placement which seems like a less common action
            matches[i] = wrapIteratorSource(matches[i], (matchResult) => {
                matchResult.gY = matchResult.gY - 3 as GU;
                matchResult.gX = matchResult.gX - 1 as GU;
                return matchResult;
            });

        }
        return matches;
    }
    //*/

    applyRules(gridModifiers: GridModifer[]): void {
        if (gridModifiers.length > 0)
        {
            throw new Error("Unable to update MouseInterpolateGrid");
        }
    }

    step(): void {
        let tempGrid = this.activeGrid;
        this.activeGrid = this.inactiveGrid;
        this.inactiveGrid = tempGrid;
        this.prepareInactiveGridForNextStep();
    }

    update(gX: GU, gY: GU, cell: FuncCell): void {
        throw new Error("Unable to update MouseInterpolateGrid");
    }

    gridDimensions(): CellRectBoundary {
        return DEFAULT_GRID_DIMENSIONS;
    }

    toJson(): { id: string, className: string, state: any; } | null {
        return null;
    }

    loadStateFromJson(version: number, jsonData: any): void {
        throw "MouseInterpolateGrid does not support loadStateFromJson"
    }

    onMouseDown(gu_x: GU, gu_y: GU): MouseDownOwner {
        return null;
    }

    getValidInteractions(gu: GU, gu_y: GU): InteractionOptions {
        return InteractionOptions.None;
    }
}