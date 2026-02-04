import { CellRectBoundary } from "../CellRectBoundary";
import { MouseDownOwner } from "../MouseDownOwner";
import { FuncCell } from "../cell/FuncCell";
import { InteractionOptions, createGrid } from "../common";
import { COLOR_GREY, GU, GridCoordinate } from "../constants";
import { GridModifer } from "../engine/GridModifier";
import { CellFlexContainer } from "../layout/CellFlexContainer";
import { CellFlexDirection, CellFlexElement } from "../layout/CellFlexTypes";
import { CellRuleCanvas } from "../layout/CellRuleCanvas";
import { INamedLayout } from "../layout/INamedLayout";
import { LayoutBinding } from "../layout/LayoutBinding";
import { getLayout } from "../layout/layout_registry";
import { newCellLayoutFromJson } from "../layout/serialization";
import { ArrayGrid } from "./ArrayGrid";
import { Subgrid } from "./Subgrid";
import { addGrid, getSubgridById, GridListGrid } from "./GridListGrid";
import { RuleListGrid } from "./RuleListGrid";
import { RuleGrid } from "./RuleGrid";
import { SubgridContainer } from "../layout/SubgridContainer";
import { editorGrid } from "../tile_rules";
import { SingleCell } from "../layout/SingleCell";
import { DragAndDropGrid } from "./DragAndDropGrid";

let _ruleContainer = new CellFlexContainer(CellFlexDirection.Column, 'rules');

export class RulesViewGrid extends ArrayGrid implements MouseDownOwner
{
    public backupGrid: FuncCell[][];

    backupGridLayouts: {[index: string]: LayoutBinding} = {};
    inactiveGridLayouts: {[index: string]: LayoutBinding} = {};
    activeGridLayouts: {[index: string]: LayoutBinding} = {};

    mouseDownContainer: SubgridContainer|null = null;

    constructor(public gu_width: GU,
                public gu_height: GU)
    {
        super("rulesView", gu_width, gu_height, (gX, gY) => FuncCell.forFilledCell("white", "white"))
        // Register the rule so it can be saved to disk
        addGrid(this, new Subgrid(this, new CellRectBoundary(0 as GU, 0 as GU, gu_width, gu_height)))
        let rulesContainer: CellFlexContainer = getLayout('rules') as CellFlexContainer
        rulesContainer.updateGrid(this.inactiveGrid, {}, this.activeGrid, 0 as GU, 0 as GU, this.activeGridLayouts)
        rulesContainer.updateGrid(this.activeGrid, this.activeGridLayouts, this.inactiveGrid, 0 as GU, 0 as GU, this.inactiveGridLayouts)
        this.backupGrid = createGrid(gu_width, gu_height, (gX, gY) => FuncCell.forFilledCell("white", "white"))
    }

    getFilterState(): [showRead: boolean, showWrite: boolean] {
        let showRead = false;
        let showWrite = false;
        let ruleFilterOptions = editorGrid.activeGridLayouts['ruleFilterOptions']
        ruleFilterOptions.bindingBoundary.forEachGU((gX, gY) => {
            let filterCell = editorGrid.cellAt(gX, gY);
            if (filterCell.borderColourMatches("green"))
            {
                if (filterCell.getImageId() === "read")
                {
                    showRead = true;
                }
                else if (filterCell.getImageId() === "write")
                {
                    showWrite = true;
                }
            }
        })
        return [showRead, showWrite];
    }


    buildRuleView(): void {
        let selectedSubgrid = editorGrid.selectedSubgrid();
        let [showRead, showWrite] = this.getFilterState();
        let ruleListGrid = RuleListGrid.getInstance();
        let listIterator = ruleListGrid.cellIterator(ruleListGrid.gridDimensions())
        let iter = listIterator.next()
        // Build the view of the ruleGrids based on the RuleListGrid order
        _ruleContainer.removeAll();
        while (! iter.done)
        {
            let gridCell = iter.value
            if (gridCell.cell.getImageId() === "outOfBounds") {
                break;
            }
            let subgrid = getSubgridById(iter.value.cell.getImageId())
            if (!subgrid || ! (subgrid.grid instanceof RuleGrid)) {
                console.debug("RulesViewGrid.buildRuleView encountered unexpected subgrid", subgrid)
                iter = listIterator.next()
                continue;
            }
            let ruleGrid: RuleGrid = subgrid.grid;
            if (showRead && ruleGrid.readsFrom(selectedSubgrid.grid.id) ||
                showWrite && ruleGrid.writesTo(selectedSubgrid.grid.id))
            {
                let ruleGridRow = new CellFlexContainer(CellFlexDirection.Row, `ruleRowFor${ruleGrid.id}`)
                ruleGridRow.addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, ruleGrid.id), `gridIdFor${ruleGrid.id}`));
                if (DragAndDropGrid.getInstance().is_dragging() && DragAndDropGrid.getInstance().heldCell.getImageId().startsWith("ruleGrid"))
                {
                    ruleGridRow.addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, "dropLeft", "white")));
                }
                else
                {
                    ruleGridRow.addElement(new SingleCell(FuncCell.forFilledCell("white", "white")));
                }
                let subgridContainer = new SubgridContainer(`subgridContainerFor${ruleGrid.id}`, subgrid, subgrid.grid.gridDataDimensions());
                ruleGridRow.addElement(subgridContainer)
                _ruleContainer.addElement(ruleGridRow);
                _ruleContainer.addElement(new SingleCell(FuncCell.forFilledCell("white", "white")));
            }
            iter = listIterator.next()
        }
    }

    applyFlexUpdatesToInactive(): void {
        let ruleContainer: CellFlexContainer = getLayout('rules') as CellFlexContainer
        let ruleSubgrid = ruleContainer.updateGrid(
            this.activeGrid, this.activeGridLayouts,
            this.inactiveGrid, 0 as GU, 0 as GU, this.inactiveGridLayouts)
        let bottomLeft = ruleSubgrid.bottomLeft();
        let topRight = ruleSubgrid.topRight();
        let gridDimensions = this.gridDimensions();
        for (let gu_x: GU = 0 as GU; gu_x < gridDimensions.gu_cellsWide; gu_x++)
        {
            let gu_y = 0 as GU;
            if (gu_x <= topRight.gX)
            {
                gu_y = bottomLeft.gY + 1 as GU;
            }
            while (gu_y < gridDimensions.gu_cellsHigh)
            {
                this.inactiveGrid[gu_x][gu_y] = FuncCell.forFilledCell("white", "white");
                gu_y++;
            }
        }
    }

    applyRules(gridModifiers: GridModifer[]): void {
        for (let x = 0; x < this.gu_width; x++)
        {
            for (let y = 0; y < this.gu_height; y++)
            {
                this.backupGrid[x][y] = this.inactiveGrid[x][y];
            }
        }
        this.backupGridLayouts = this.inactiveGridLayouts
        this.inactiveGridLayouts = {}
        this.buildRuleView();
        this.applyFlexUpdatesToInactive();
    }

    public cancelStep(): void {
        let temp = this.inactiveGrid;
        this.inactiveGrid = this.backupGrid;
        this.backupGrid = temp;
        this.inactiveGridLayouts = this.backupGridLayouts;
        this.backupGridLayouts = {}
        super.cancelStep();
    }

    step(): void {
        let temp = this.inactiveGridLayouts;
        this.inactiveGridLayouts = this.activeGridLayouts;
        this.activeGridLayouts = temp;
        super.step();
    }

    public toJson(): {id: string, className: string, state: any}
    {
        let ruleJson = super.toJson();
        if (ruleJson.state.activeGridLayouts || ruleJson.state.inactiveGridLayouts)
        {
            console.error("Unexpected parameter(s) found activeGridLayouts or inactiveGridLayouts in existing state", ruleJson);
            throw "Unexpected parameter(s) found activeGridLayouts or inactiveGridLayouts in existing state";
        }
        ruleJson.className = "RulesViewGrid"
        let activeGridLayoutsJson: {[name: string]: any} = {};
        // TODO: if we just save the rule layout is that enough and we can then reload the active / inactive grid layouts
        // from that as a base?
        ruleJson.state.ruleContainer = (getLayout('rules') as CellFlexContainer).toJson();
        for (let key in this.activeGridLayouts)
        {
            if (this.activeGridLayouts.hasOwnProperty(key) && this.activeGridLayouts[key] !== undefined)
            {
                let binding = this.activeGridLayouts[key]
                activeGridLayoutsJson[key] = {
                    name: binding.layout.name,
                    bindingBoundary: binding.bindingBoundary.toJson()
                }
            }
        }
        ruleJson.state.activeGridLayouts = activeGridLayoutsJson;

        let inactiveGridLayoutsJson: {[name: string]: any} = {};
        for (let key in this.inactiveGridLayouts)
        {
            if (this.inactiveGridLayouts.hasOwnProperty(key) && this.inactiveGridLayouts[key] !== undefined)
            {
                let binding = this.inactiveGridLayouts[key]
                inactiveGridLayoutsJson[key] = {
                    layout: binding.layout.name,
                    bindingBoundary: binding.bindingBoundary.toJson()
                }
            }
        }
        ruleJson.state.inactiveGridLayouts = inactiveGridLayoutsJson;

        return ruleJson
    }

    loadStateFromJson(version: number, jsonData: any): void {
        if (! jsonData.activeGridLayouts)
        {
            console.error("No activeGridLayouts found")
        }
        super.loadStateFromJson(version, jsonData)
        for (let gX = 0; gX < this.activeGrid.length && gX < jsonData.length; gX++)
        {
            for (let gY = 0; gY < this.activeGrid[gX].length && gY < jsonData[gX].length; gY++)
            {
                this.activeGrid[gX][gY] = jsonData[gX][gY];
                this.inactiveGrid[gX][gY] = jsonData[gX][gY];
            }
        }
        //clearLayoutRegistry();
        console.log("rules", newCellLayoutFromJson(version, jsonData.ruleContainer) as CellFlexContainer)
        //logRegistry()
        this.activeGridLayouts = {}
        for (let key in jsonData.activeGridLayouts)
        {
            let layout: INamedLayout = getLayout(key);
            if (! layout)
            {
                console.warn("Layout does not exist already from activeGridLayouts", key)
                continue;
                // layout = newCellLayoutFromJson(version, jsonData.activeGridLayouts[key])
            }
            this.activeGridLayouts[key] = new LayoutBinding(
                layout, CellRectBoundary.createFromJson(version, jsonData.activeGridLayouts[key].bindingBoundary), this.activeGrid)
        }
        this.inactiveGridLayouts = {}
        for (let key in jsonData.inactiveGridLayouts)
        {
            let layout: INamedLayout = getLayout(key);
            if (! layout)
            {
                console.warn("Layout does not exist already from inactiveGridLayouts", key)
                continue;
                // layout = newCellLayoutFromJson(version, jsonData.inactiveGridLayouts[key])
            }
            this.inactiveGridLayouts[key] = new LayoutBinding(
                layout, CellRectBoundary.createFromJson(version, jsonData.inactiveGridLayouts[key].bindingBoundary), this.inactiveGrid)
        }
    }

    update(gX: GU, gY: GU, cell: FuncCell)
    {
        this.throwIfOutOfBounds(gX, gY);
        let rules = this.activeGridLayouts["rules"];
        let rulesContainer = rules.layout as CellFlexContainer
        let gridCoordinate = {gX: gX, gY: gY};
        rulesContainer.forElementsDepthFirst((element: CellFlexElement) => {
            let flexibleLayout = this.activeGridLayouts[element.name]
            if (flexibleLayout && flexibleLayout.bindingBoundary.contains(gridCoordinate))
            {
                if (element.name.startsWith("subgridContainerFor"))
                {
                    let layoutBinding = this.activeGridLayouts[element.name];
                    let internalCoordinate = layoutBinding.bindingBoundary.toInternalCoordinate(gridCoordinate)
                    let subgridContainer = (layoutBinding.layout as SubgridContainer)
                    subgridContainer.subgrid.grid.update(internalCoordinate.gX, internalCoordinate.gY, cell);
                    return false;
                }
            }
            return true;
        });
    }

    getValidInteractions(gu_x: GU, gu_y: GU): InteractionOptions {
        let rules = this.activeGridLayouts["rules"];
        let rulesContainer = rules.layout as CellFlexContainer
        let validInteractions = InteractionOptions.None;
        let gridCoordinate = {gX: gu_x, gY: gu_y};
        rulesContainer.forElementsDepthFirst((element: CellFlexElement) => {
            let flexibleLayout = this.activeGridLayouts[element.name]
            if (flexibleLayout && flexibleLayout.bindingBoundary.contains(gridCoordinate))
            {
                if (element.name.startsWith("subgridContainerFor"))
                {
                    let layoutBinding = this.activeGridLayouts[element.name];
                    let internalCoordinate = layoutBinding.bindingBoundary.toInternalCoordinate(gridCoordinate)
                    validInteractions = (layoutBinding.layout as SubgridContainer).subgrid.grid.getValidInteractions(internalCoordinate.gX, internalCoordinate.gY)
                    return false;
                }
            }
            return true;
        });
        return validInteractions;
    }

    onMouseDown(gX: GU, gY: GU): MouseDownOwner|null {
        let rules = this.activeGridLayouts["rules"];
        let rulesContainer = rules.layout as CellFlexContainer
        let gridCoordinate = {gX: gX, gY: gY};
        let downCell: FuncCell = this.cellAt(gX, gY);
        if (downCell.getImageId() && downCell.getImageId().startsWith("ruleGrid"))
        {
            DragAndDropGrid.getInstance().startDrag(downCell);
            return this;
        }
        rulesContainer.forElementsDepthFirst((element: CellFlexElement) => {
            let flexibleLayout = this.activeGridLayouts[element.name]
            console.debug("RuleGrid.onMouseDown checking " + element.name, flexibleLayout)
            if (flexibleLayout && flexibleLayout.bindingBoundary.contains(gridCoordinate))
            {
                console.debug("RuleGrid.onMouseDown contains " + element.name)
                if (element.name.startsWith("subgridContainerFor"))
                {
                    console.debug('RuleGrid.onMouseDown found ' +  element.name)
                    let layoutBinding = this.activeGridLayouts[element.name];
                    let subgridContainer = layoutBinding.layout as SubgridContainer;
                    this.mouseDownContainer = subgridContainer.onLayoutMouseDown(this, layoutBinding.bindingBoundary, gridCoordinate) as SubgridContainer
                    return false;
                }
            }
            return true;
        });
        if (this.mouseDownContainer !== null)
        {
            console.debug("RuleGrid.onMouseDown Returning this as owner")
            return this;
        }
        return null;
    }

    onMouseMove(coordinate: GridCoordinate): void {
        // Automatically swap the rule orders when the user is dragging a ruleGridId around
        if (DragAndDropGrid.getInstance().is_dragging() && DragAndDropGrid.getInstance().heldCell.getImageId().startsWith("ruleGrid"))
        {
            console.debug("Dragging ruleGrid", DragAndDropGrid.getInstance().heldCell.getImageId(), DragAndDropGrid.getInstance().currentPosition, coordinate);
            let ruleContainerLayout = this.activeGridLayouts[_ruleContainer.name];
            if (ruleContainerLayout && ruleContainerLayout.bindingBoundary.contains(coordinate))
            {
                _ruleContainer.forElementsDepthFirst((element: CellFlexElement) => {
                    if (element.name.startsWith("ruleRowFor"))
                    {
                        let elementLayout = this.activeGridLayouts[element.name];
                        if (elementLayout && element instanceof CellFlexContainer &&
                            elementLayout.bindingBoundary.contains(coordinate) &&
                            this.cellAt(elementLayout.bindingBoundary.gu_x, elementLayout.bindingBoundary.gu_y).getImageId().startsWith("ruleGrid"))
                        {
                            console.debug("Reordering", DragAndDropGrid.getInstance().heldCell.getImageId(), this.cellAt(elementLayout.bindingBoundary.gu_x, elementLayout.bindingBoundary.gu_y).getImageId());
                            RuleListGrid.getInstance().reorderRuleList(
                               DragAndDropGrid.getInstance().heldCell.getImageId(),
                               this.cellAt(elementLayout.bindingBoundary.gu_x, elementLayout.bindingBoundary.gu_y).getImageId()
                            )
                            return false;
                        }
                    }
                    return true;
                })
                this.buildRuleView();
            }

        }
        if (this.mouseDownContainer === null)
        {
            console.debug("RuleGrid.onMouseMove called with mouseDownContainer not set");
            return;
        }
        let mouseDownBinding = this.activeGridLayouts[this.mouseDownContainer.name];
        if (mouseDownBinding === undefined)
        {
            console.error("RuleGrid.onMouseMove called but no activeGridLayout found for mouseDownCanvas", this.mouseDownContainer)
            return;
        }
        //let cellRuleCoordinate = mouseDownBinding.bindingBoundary.toInternalCoordinate(coordinate)
        this.mouseDownContainer.onLayoutMouseMove(this, mouseDownBinding.bindingBoundary, coordinate);
    }

    onMouseUp(coordinate: GridCoordinate|null): void {
        console.debug("RuleGrid.onMouseUp()", coordinate);
        if (this.mouseDownContainer === null)
        {
            console.info("RuleGrid.onMouseUp called but mouseDownContainer not set");
            return;
        }
        let mouseDownBinding = this.activeGridLayouts[this.mouseDownContainer.name];
        if (mouseDownBinding === undefined)
        {
            console.error("RuleGrid.onMouseUp called but no activeGridLayout found for mouseDownCanvas", this.mouseDownContainer)
            return;
        }
        this.mouseDownContainer.onLayoutMouseUp(this, mouseDownBinding.bindingBoundary, coordinate);
    }
}