
import { LayoutBinding } from "./LayoutBinding";
import { FuncCell } from "../cell/FuncCell";
import { CellRectBoundary } from "../CellRectBoundary";
import { INamedLayout } from "./INamedLayout";
import { CellFlexElement } from "./CellFlexTypes";
import { COLOR_GREY, GU, GridCoordinate } from "../constants";
import { Grid } from "../grid/Grid";
import { rulesArrayGrid } from "../grid/EditorGrid";
import { IUpdateCell } from "./IUpdateCell";
import { InteractionOptions } from "../common";
import { MouseDownOwner } from "../MouseDownOwner";
import { ILayoutMouseDownOwner } from "./ILayoutMouseDownOwner";

type ScrollableSubgridMouseDown = "None" | "ChildDown"
    | "UpArrow" | "DownArrow" | "VerticalBar"
    | "LeftArrow" | "RightArrow" | "HorizontalBar";

export class ScrollableSubgridElement implements INamedLayout, CellFlexElement, IUpdateCell, ILayoutMouseDownOwner {
    static scrollableLayoutNames: string[] = [];
    private priorTopLeftCoordinate: GridCoordinate;
    private childMouseDownOwner: MouseDownOwner|null = null;
    private mouseDownStatus: ScrollableSubgridMouseDown = "None"

    constructor(public name: string, private elementBoundary: CellRectBoundary, private childGrid: Grid,
                private topLeftCoordinate: GridCoordinate = {gX: 0 as GU, gY: 0 as GU})
    {
        this.requireValidDisplayBoundary();
        ScrollableSubgridElement.scrollableLayoutNames.push(name);
        this.priorTopLeftCoordinate = {gX: this.topLeftCoordinate.gX, gY: topLeftCoordinate.gY};
    }

    updateCell(layout: LayoutBinding, coordinate: GridCoordinate, cell: FuncCell): void {
        if (coordinate.gX === layout.bindingBoundary.bottomRight().gX && this.getDrawScrollbars().vertical ||
            coordinate.gY === layout.bindingBoundary.bottomRight().gY && this.getDrawScrollbars().horizontal)
        {
            return;
        }
        let internalCoordinate = layout.bindingBoundary.toInternalCoordinate(coordinate);
        this.childGrid.update(internalCoordinate.gX + this.topLeftCoordinate.gX, internalCoordinate.gY + this.topLeftCoordinate.gY, cell);
    }

    getDrawScrollbars()
    {
        let gridDimensions = this.childGrid.gridDimensions();
        let drawHorizontalScroll: boolean = gridDimensions.gu_cellsWide > this.elementBoundary.gu_cellsWide;
        let drawVerticalScroll: boolean = gridDimensions.gu_cellsHigh > this.elementBoundary.gu_cellsHigh;
        drawHorizontalScroll || (drawVerticalScroll && gridDimensions.gu_cellsWide > (this.elementBoundary.gu_cellsWide - 1))
        drawVerticalScroll = drawVerticalScroll || (drawHorizontalScroll && gridDimensions.gu_cellsHigh > (this.elementBoundary.gu_cellsHigh - 1))
        return {'horizontal': drawHorizontalScroll, 'vertical': drawVerticalScroll};
    }

    updateGrid(ro_priorGrid: FuncCell[][], ro_priorLayoutLookup: { [index: string]: LayoutBinding; }, grid: FuncCell[][], gu_cellX: GU, gu_cellY: GU, out_LayoutLookup: { [index: string]: LayoutBinding; }): CellRectBoundary {
        this.requireValidDisplayBoundary();
        ///*
        let priorLayout = ro_priorLayoutLookup[this.name];
        if (priorLayout !== undefined)
        {
            let priorBottomRight = priorLayout.bindingBoundary.bottomRight();
            let priorVerticalScroll = ro_priorGrid[priorBottomRight.gX][priorBottomRight.gY].getImageId() === 'scrollDownActive';
            let priorWidth = priorLayout.bindingBoundary.gu_cellsWide;
            let childGridDimensions = this.childGrid.gridDimensions();
            if (priorVerticalScroll)
            {
                priorWidth = priorWidth - 1 as GU
            }
            if (this.priorTopLeftCoordinate.gX + priorWidth >= childGridDimensions.gu_cellsWide)
            {
                priorWidth = childGridDimensions.gu_cellsWide - this.priorTopLeftCoordinate.gX as GU
            }
            if (priorWidth < 0)
            {
                priorWidth = 0 as GU;
            }
            let priorBottomLeft = priorLayout.bindingBoundary.bottomLeft();
            let priorHorizontalSroll = ro_priorGrid[priorBottomLeft.gX][priorBottomLeft.gY].getImageId() === 'scrollLeftActive';
            let priorHeight = priorLayout.bindingBoundary.gu_cellsHigh;
            if (priorHorizontalSroll)
            {
                priorHeight = priorHeight - 1 as GU
            }
            if (this.priorTopLeftCoordinate.gY + priorHeight >= childGridDimensions.gu_cellsHigh)
            {
                priorHeight = childGridDimensions.gu_cellsHigh - this.priorTopLeftCoordinate.gY as GU;
            }
            if (priorHeight < 0)
            {
                priorHeight = 0 as GU;
            }
            let priorElementDimensions = new CellRectBoundary(
                this.priorTopLeftCoordinate.gX, this.priorTopLeftCoordinate.gY,
                priorWidth, priorHeight);
            // priorElementDimensions.forEachGU((gX: GU, gY: GU) => {
            //     this.childGrid.update(gX, gY, ro_priorGrid[gX + priorLayout.bindingBoundary.gu_x][gY + priorLayout.bindingBoundary.gu_y]);
            // })
        }
        //*/
        // Copy the child grid values into the grid we are updating
        this.elementBoundary.forEachGU((boundaryOffsetGx: GU, boundaryOffsetGy: GU) => {
            let gridGx = gu_cellX + boundaryOffsetGx;
            let gridGy = gu_cellY + boundaryOffsetGy;
            if (gridGx >= grid.length || gridGy >= grid[gridGx].length)
            {
                console.warn("ScrollableSubgridContainer tried to write childElement data outside the grid boundary");
                return;
            }
            let childGx: GU = (this.topLeftCoordinate.gX + boundaryOffsetGx) as GU;
            let childGy: GU = (this.topLeftCoordinate.gY + boundaryOffsetGy) as GU;
            let childGridDimensions = this.childGrid.gridDimensions()
            if (childGx >= childGridDimensions.gu_cellsWide || childGy >= childGridDimensions.gu_cellsHigh)
            {
                return;
            }
            grid[gridGx][gridGy] = this.childGrid.cellAt(childGx, childGy);
        });

        // Draw the scrollbars as appropriate
        let drawScrollbars = this.getDrawScrollbars();
        let lastColumn = gu_cellX + this.elementBoundary.gu_cellsWide - 1 as GU;
        let lastRow = gu_cellY + this.elementBoundary.gu_cellsHigh - 1 as GU;
        if (drawScrollbars.vertical)
        {
            let verticalScrollUp = {gX: lastColumn, gY: gu_cellY};
            let verticalScrollDown = {gX: lastColumn, gY: lastRow};
            for (let gY = gu_cellY + 1 as GU; gY < verticalScrollDown.gY; gY++)
            {
                grid[verticalScrollUp.gX][gY] = FuncCell.forImageCell(COLOR_GREY, "scrollVerticalEmpty");
            }
            let verticalScrollbarOffset = this.getVerticalScrollbarBarGy();
            if (verticalScrollbarOffset === null)
            {
                console.warn("Unexpectedly found missing verticalScrollbarOffset but vertical scrollbar");
                verticalScrollbarOffset = 0 as GU;
            }
            grid[verticalScrollUp.gX][gu_cellY + 1 + verticalScrollbarOffset] = FuncCell.forImageCell(COLOR_GREY, "scrollVerticalBar");
            grid[verticalScrollUp.gX][verticalScrollUp.gY] = FuncCell.forImageCell(COLOR_GREY, "scrollUpActive")
            grid[verticalScrollDown.gX][verticalScrollDown.gY] = FuncCell.forImageCell(COLOR_GREY, "scrollDownActive")
        }
        if (drawScrollbars.horizontal)
        {
            let horizontalScrollLeft = {gX: gu_cellX, gY: lastRow};
            let horizontalScrollRight = {gX: lastColumn, gY: lastRow};
            if (drawScrollbars.vertical)
            {
                horizontalScrollRight = {gX: (lastColumn - 1) as GU, gY: lastRow};
            }
            for (let gX = gu_cellX + 1 as GU; gX < horizontalScrollRight.gX; gX++)
            {
                grid[gX][horizontalScrollLeft.gY] = FuncCell.forImageCell(COLOR_GREY, "scrollHorizontalEmpty");
            }
            let horizontalScrollBarOffset = this.getHorizontalScrollbarBarGx();
            if (horizontalScrollBarOffset === null)
            {
                console.warn("Unexpectedly found missing horizontalScrollBarOffset but horizontal scrollbar");
                horizontalScrollBarOffset = 0 as GU;
            }
            grid[horizontalScrollBarOffset + gu_cellX + 1][horizontalScrollLeft.gY] = FuncCell.forImageCell(COLOR_GREY, "scrollHorizontalBar");
            grid[horizontalScrollLeft.gX][horizontalScrollLeft.gY] = FuncCell.forImageCell(COLOR_GREY, "scrollLeftActive")
            grid[horizontalScrollRight.gX][horizontalScrollRight.gY] = FuncCell.forImageCell(COLOR_GREY, "scrollRightActive")
        }
        let layoutBoundary = new CellRectBoundary(gu_cellX, gu_cellY, this.elementBoundary.gu_cellsWide, this.elementBoundary.gu_cellsHigh);
        out_LayoutLookup[this.name] = new LayoutBinding(this, layoutBoundary, grid);
        this.priorTopLeftCoordinate
        return layoutBoundary;
    }

    getVerticalScrollbarBarGy(): GU|null
    {
        let scrollChannelHeight = this.getVerticalScrollBarChannelHeight();
        if (! this.getDrawScrollbars().vertical || scrollChannelHeight === 0)
        {
            return null;
        }
        return Math.floor(this.topLeftCoordinate.gY / this.getVerticalChildMovementPerScrollBarMovement()) as GU;
    }

    getVerticalScrollBarChannelHeight(): GU
    {
        if (! this.getDrawScrollbars().vertical)
        {
            return 0 as GU;
        }
        return (this.elementBoundary.bottomRight().gY - this.elementBoundary.topRight().gY - 1) as GU
    }

    getVerticalChildMovementPerScrollBarMovement(): number
    {
        let scrollChannelHeight = this.getVerticalScrollBarChannelHeight();
        let childDisplayDimensions = this.getChildDisplayDimensions();
        let cellsOutsideView = this.childGrid.gridDimensions().gu_cellsHigh - childDisplayDimensions.gu_cellsHigh
        if ((scrollChannelHeight - 1) === 0)
        {
            scrollChannelHeight = 2 as GU;
        }
        return cellsOutsideView / (scrollChannelHeight - 1);
    }


    getHorizontalChildMovementPerScrollBarMovement(): number
    {
        let scrollChannelWidth = this.getHorizontalScrollBarChannelWidth();
        let childDisplayDimensions = this.getChildDisplayDimensions();
        let cellsOutsideView = this.childGrid.gridDimensions().gu_cellsWide - childDisplayDimensions.gu_cellsWide
        if ((scrollChannelWidth - 1) === 0)
        {
            scrollChannelWidth = 2 as GU;
        }
        return cellsOutsideView / (scrollChannelWidth - 1);
    }

    getHorizontalScrollbarBarGx(): GU|null
    {
        if (! this.getDrawScrollbars().horizontal)
        {
            return null;
        }
        return Math.floor(this.topLeftCoordinate.gX / this.getHorizontalChildMovementPerScrollBarMovement()) as GU;
    }

    getHorizontalScrollBarChannelWidth(): GU
    {
        if (! this.getDrawScrollbars().horizontal)
        {
            return 0 as GU;
        }
        let width = (this.elementBoundary.bottomRight().gX - this.elementBoundary.bottomLeft().gX - 1) as GU
        if (this.getDrawScrollbars().vertical)
        {
            width = width - 1 as GU;
        }
        return width;
    }

    getChildDisplayDimensions(): CellRectBoundary
    {
        let drawScrollbars = this.getDrawScrollbars();
        let childDisplayDimensions = new CellRectBoundary(
            this.elementBoundary.gu_x, this.elementBoundary.gu_y,
            this.elementBoundary.gu_cellsWide, this.elementBoundary.gu_cellsHigh);
        let childGridDimensions = this.childGrid.gridDimensions();
        if (drawScrollbars.horizontal)
        {
            childDisplayDimensions.gu_cellsHigh = childDisplayDimensions.gu_cellsHigh - 1 as GU;
        }
        if (childGridDimensions.gu_cellsHigh < childDisplayDimensions.gu_cellsHigh)
        {
            childDisplayDimensions.gu_cellsHigh = childGridDimensions.gu_cellsHigh;
        }
        if (drawScrollbars.vertical)
        {
            childDisplayDimensions.gu_cellsWide = childDisplayDimensions.gu_cellsWide - 1 as GU;
        }
        if (childGridDimensions.gu_cellsWide < childDisplayDimensions.gu_cellsWide)
        {
            childDisplayDimensions.gu_cellsWide = childGridDimensions.gu_cellsWide;
        }
        return childDisplayDimensions;
    }

    onLayoutMouseDown(grid: Grid, bindingBoundary: CellRectBoundary, downCoordinate: GridCoordinate): ScrollableSubgridElement|null
    {
        // let internalDownCoordinate = bindingBoundary.toInternalCoordinate(absoluteDownCoordinate);
        // If they are potentially clicking on the vertical scrollbar
        let bottomRight = bindingBoundary.bottomRight();
        let topRight = bindingBoundary.topRight();
        let bottomRightCell = grid.cellAt(bottomRight.gX, bottomRight.gY);
        let bottomLeft = bindingBoundary.bottomLeft();
        let bottomLeftCell = grid.cellAt(bottomLeft.gX, bottomRight.gY);
        if ( this.getDrawScrollbars().vertical && downCoordinate.gX === bottomRight.gX)
        {
            if (bottomRightCell.getImageId() === 'scrollDownActive')
            {
                let scrollGy = this.getVerticalScrollbarBarGy();
                let scrollChannelHeight = this.getVerticalScrollBarChannelHeight();
                let childMovementPerBarUnit = this.getVerticalChildMovementPerScrollBarMovement();
                // Pressing the up arrow
                if (downCoordinate.gX === topRight.gX && downCoordinate.gY === topRight.gY)
                {
                    // The stop bar already at the top
                    if (scrollGy === 0 && this.topLeftCoordinate.gY <= 0)
                    {
                        console.debug("Not scrolling, already at the top");
                    }
                    else if (scrollGy === 0 ||
                             this.topLeftCoordinate.gY === Math.ceil((scrollGy - 1) * childMovementPerBarUnit)
                    )
                    {
                        this.topLeftCoordinate.gY = (this.topLeftCoordinate.gY - 1)  as GU;
                    }
                    else
                    {
                        this.topLeftCoordinate.gY = Math.ceil((scrollGy - 1) * childMovementPerBarUnit) as GU;
                    }
                    this.mouseDownStatus = "UpArrow";
                }
                // Pressing the down arrow
                else if  (downCoordinate.gX === bottomRight.gX && downCoordinate.gY === bottomRight.gY)
                {
                    // The stop bar already at the bottom
                    if (scrollGy === scrollChannelHeight &&
                        this.topLeftCoordinate.gY + this.getChildDisplayDimensions().gu_cellsHigh - 1 >= this.childGrid.gridDimensions().gu_cellsHigh)
                    {
                        console.debug("Not scrolling, already at the bottom");
                    }
                    else if (scrollGy === scrollChannelHeight ||
                             Math.floor((scrollGy + 1) * childMovementPerBarUnit) === this.topLeftCoordinate.gY)
                    {
                        this.topLeftCoordinate.gY = (this.topLeftCoordinate.gY + 1)  as GU;
                    }
                    else
                    {
                        this.topLeftCoordinate.gY = Math.ceil((scrollGy + 1) * childMovementPerBarUnit) as GU;
                    }
                    this.mouseDownStatus = "DownArrow";
                }
                else
                {
                    let calculatedLocation = Math.ceil((downCoordinate.gY - topRight.gY - 1) * childMovementPerBarUnit) as GU;

                    if (this.topLeftCoordinate.gY === calculatedLocation)
                    {
                        // We should move by at least one grid unit based on where the direction is relative to the
                        // clicked location
                        // Not sure if this is normal scrollbar behaviour but it seems more correct to me than just
                        // staying in the same spot when a user is telling you to move
                        // Might need to fix this so it's different for drag vs click
                        let clickedScrollGy = downCoordinate.gY - topRight.gY  as GU;
                        if (clickedScrollGy < scrollGy && this.topLeftCoordinate.gY > 0)
                        {
                            console.debug("Choosing to move up")
                            this.topLeftCoordinate.gY = this.topLeftCoordinate.gY - 1 as GU;
                        }
                        else if (clickedScrollGy > scrollGy &&
                                 this.topLeftCoordinate.gY + this.getChildDisplayDimensions().gu_cellsHigh < this.childGrid.gridDimensions().gu_cellsHigh)
                        {
                            console.debug("Choosing to move down")
                            this.topLeftCoordinate.gY = this.topLeftCoordinate.gY + 1 as GU;
                        }
                        else
                        {
                            console.debug("User wants the scrollbar to stay in the same location");
                        }
                    }
                    else
                    {
                        this.topLeftCoordinate.gY = calculatedLocation;
                    }
                    this.mouseDownStatus = "VerticalBar"
                }
            }
        }
        else if ( this.getDrawScrollbars().horizontal && downCoordinate.gY === bottomLeft.gY)
        {
            if (bottomLeftCell.getImageId() === 'scrollLeftActive')
            {
                let scrollGx = this.getHorizontalScrollbarBarGx();
                let scrollChannelWidth = this.getHorizontalScrollBarChannelWidth();
                let childMovementPerBarUnit = this.getHorizontalChildMovementPerScrollBarMovement();
                // Pressing the left arrow
                if (downCoordinate.gX === bottomLeft.gX && downCoordinate.gY === bottomLeft.gY)
                {
                    // The stop bar already at the top
                    if (scrollGx === 0 && this.topLeftCoordinate.gX <= 0)
                    {
                        console.debug("Not scrolling, already at the top");
                    }
                    else if (scrollGx === 0 ||
                             this.topLeftCoordinate.gX === Math.ceil((scrollGx - 1) * childMovementPerBarUnit)
                    )
                    {
                        this.topLeftCoordinate.gX = (this.topLeftCoordinate.gX - 1)  as GU;
                    }
                    else
                    {
                        this.topLeftCoordinate.gX = Math.ceil((scrollGx - 1) * childMovementPerBarUnit) as GU;
                    }
                    this.mouseDownStatus = "LeftArrow";
                }
                // Pressing the right arrow
                else if  (downCoordinate.gX === (bottomLeft.gX + this.getHorizontalScrollBarChannelWidth() + 1) && downCoordinate.gY === bottomLeft.gY)
                {
                    // The stop bar already at the bottom
                    if (scrollGx === scrollChannelWidth &&
                        this.topLeftCoordinate.gX + this.getChildDisplayDimensions().gu_cellsWide - 1 >= this.childGrid.gridDimensions().gu_cellsWide)
                    {
                        console.debug("Not scrolling, already at the bottom");
                    }
                    else if (scrollGx === scrollChannelWidth ||
                                Math.ceil((scrollGx + 1) * childMovementPerBarUnit) === this.topLeftCoordinate.gX)
                    {
                        this.topLeftCoordinate.gX = (this.topLeftCoordinate.gX + 1)  as GU;
                    }
                    else
                    {
                        this.topLeftCoordinate.gX = Math.ceil((scrollGx + 1) * childMovementPerBarUnit) as GU;
                    }
                    this.mouseDownStatus = "RightArrow";
                }
                else
                {
                    let calculatedLocation = Math.ceil((downCoordinate.gX - bottomLeft.gX - 1) * childMovementPerBarUnit) as GU;
                    if (this.topLeftCoordinate.gX === calculatedLocation)
                    {
                        // We should move by at least one grid unit based on where the direction is relative to the
                        // clicked location
                        // Not sure if this is normal scrollbar behaviour but it seems more correct to me than just
                        // staying in the same spot when a user is telling you to move
                        // Might need to fix this so it's different for drag vs click
                        let clickedScrollGX = downCoordinate.gX - topRight.gX  as GU;
                        if (clickedScrollGX < scrollGx && this.topLeftCoordinate.gX > 0)
                        {
                            console.debug("Choosing to move up")
                            this.topLeftCoordinate.gX = this.topLeftCoordinate.gX - 1 as GU;
                        }
                        else if (clickedScrollGX > scrollGx &&
                                    this.topLeftCoordinate.gX + this.getChildDisplayDimensions().gu_cellsWide < this.childGrid.gridDimensions().gu_cellsHigh)
                        {
                            console.debug("Choosing to move down")
                            this.topLeftCoordinate.gX = this.topLeftCoordinate.gX + 1 as GU;
                        }
                        else
                        {
                            console.debug("User wants the scrollbar to stay in the same location");
                        }
                    }
                    else
                    {
                        this.topLeftCoordinate.gX = calculatedLocation;
                    }
                    this.mouseDownStatus = "HorizontalBar";
                }
            }
        }
        else
        {
            let internalCoordinate = bindingBoundary.toInternalCoordinate(downCoordinate);
            this.childMouseDownOwner = this.childGrid.onMouseDown(
                internalCoordinate.gX + this.topLeftCoordinate.gX as GU,
                internalCoordinate.gY + this.topLeftCoordinate.gY as GU);
            if (this.childMouseDownOwner !== null)
            {
                this.mouseDownStatus = "ChildDown";
            }
            else
            {
                this.mouseDownStatus = "None";
                return null;
            }
        }
        this.ensureTopLeftCoordinateWithinBounds();
        return this;
    }

    ensureTopLeftCoordinateWithinBounds()
    {
        let scrollChannelHeight = this.getVerticalScrollBarChannelHeight();
        let childDimensions = this.getChildDisplayDimensions();
        let childGridDimensions = this.childGrid.gridDimensions();
        if (this.topLeftCoordinate.gY !== Math.floor(this.topLeftCoordinate.gY))
        {
            console.debug("topLeftCoordinate is not an integer", this.topLeftCoordinate);
            this.topLeftCoordinate.gY = Math.ceil(this.topLeftCoordinate.gY) as GU;
        }
        if (this.topLeftCoordinate.gY + childDimensions.gu_cellsHigh >= childGridDimensions.gu_cellsHigh)
        {
            this.topLeftCoordinate.gY = childGridDimensions.gu_cellsHigh - 1 - scrollChannelHeight as GU;
        }
        if (this.topLeftCoordinate.gY < 0)
        {
            this.topLeftCoordinate.gY = 0 as GU;
        }
        if (this.topLeftCoordinate.gX !== Math.floor(this.topLeftCoordinate.gX))
        {
            console.debug("topLeftCoordinate.gX is not an integer", this.topLeftCoordinate);
            this.topLeftCoordinate.gX = Math.ceil(this.topLeftCoordinate.gX) as GU;
        }
        let scrollChannelWidth = this.getHorizontalScrollBarChannelWidth();
        if (this.topLeftCoordinate.gX + childDimensions.gu_cellsWide >= childGridDimensions.gu_cellsWide)
        {
            this.topLeftCoordinate.gX = childGridDimensions.gu_cellsWide - 1 - scrollChannelWidth as GU;
        }
        if (this.topLeftCoordinate.gX < 0)
        {
            this.topLeftCoordinate.gX = 0 as GU;
        }
    }

    scrollVerticalBy(grid: Grid, bindingBoundary: CellRectBoundary, deltaY: number)
    {
        let bottomRight = bindingBoundary.bottomRight();
        let bottomRightCell = grid.cellAt(bottomRight.gX, bottomRight.gY);
        if (bottomRightCell.getImageId() === 'scrollDownActive')
        {
            let childMovementPerBarUnit = this.getVerticalChildMovementPerScrollBarMovement();
            this.topLeftCoordinate.gY = this.topLeftCoordinate.gY + Math.floor(childMovementPerBarUnit * deltaY) as GU;
        }
        this.ensureTopLeftCoordinateWithinBounds();
    }

    getValidLayoutInteractions(grid: Grid, bindingBoundary: CellRectBoundary, gridCoordinate: GridCoordinate): InteractionOptions {
        // let internalDownCoordinate = layoutBinding.bindingBoundary.toInternalCoordinate(absoluteDownCoordinate);
        // If they are potentially clicking on the vertical scrollbar
        let bottomRight = bindingBoundary.bottomRight();
        let bottomRightCell = grid.cellAt(bottomRight.gX, bottomRight.gY);
        let bottomLeft = bindingBoundary.bottomLeft();
        let bottomLeftCell = grid.cellAt(bottomLeft.gX, bottomRight.gY);
        if ( this.getDrawScrollbars().vertical && gridCoordinate.gX === bottomRight.gX)
        {
            if (bottomRightCell.getImageId() === 'scrollDownActive')
            {
                return InteractionOptions.Click;
            }
            return InteractionOptions.None;
        }
        else if ( this.getDrawScrollbars().horizontal && gridCoordinate.gY === bottomLeft.gY)
        {
            if (bottomLeftCell.getImageId() === 'scrollLeftActive')
            {
                return InteractionOptions.Click;
            }
            return InteractionOptions.None
        }
        else
        {
            let internalCoordinate = bindingBoundary.toInternalCoordinate(gridCoordinate);
            return this.childGrid.getValidInteractions(this.topLeftCoordinate.gX + internalCoordinate.gX as GU, this.topLeftCoordinate.gY + internalCoordinate.gY as GU);
        }
    }

    onLayoutMouseMove(grid: Grid, layoutArea: CellRectBoundary, coordinate: GridCoordinate): void {
        if (this.mouseDownStatus === "ChildDown" && this.childMouseDownOwner !== null)
        {
            let internalCoordinate = layoutArea.toInternalCoordinate(coordinate)
            this.childMouseDownOwner.onMouseMove({
                "gX": internalCoordinate.gX + this.topLeftCoordinate.gX as GU,
                "gY": internalCoordinate.gY + this.topLeftCoordinate.gY as GU
            });
        }
    }

    onLayoutMouseUp(grid: Grid, layoutArea: CellRectBoundary, coordinate: GridCoordinate): void {
        if (this.childMouseDownOwner !== null)
        {
            let internalCoordinate = layoutArea.toInternalCoordinate(coordinate)
            this.childMouseDownOwner.onMouseUp({
                "gX": internalCoordinate.gX + this.topLeftCoordinate.gX as GU,
                "gY": internalCoordinate.gY + this.topLeftCoordinate.gY as GU
            });
        }
        this.mouseDownStatus = "None";
        this.childMouseDownOwner = null;
    }

    forElementsDepthFirst(iteratorCallback: (element: CellFlexElement) => undefined|boolean): undefined|boolean {
        throw new Error("Method not implemented.");
    }

    toJson(): { name: string; className: string; state: any; } {
        throw new Error("Method not implemented.");
    }

    requireValidDisplayBoundary(): void {
        let childGridDimensions = this.childGrid.gridDimensions()
        if (this.elementBoundary.gu_cellsHigh < 4 &&  childGridDimensions.gu_cellsHigh > this.elementBoundary.gu_cellsHigh ||
            this.elementBoundary.gu_cellsWide < 4 &&  childGridDimensions.gu_cellsWide > this.elementBoundary.gu_cellsWide)
        {
            throw `The ScrollableSubgridContainer ${this.name} has no room to fit a scrollbar`
        }
    }
}