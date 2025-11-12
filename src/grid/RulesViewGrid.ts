import { CellRectBoundary } from "../CellRectBoundary";
import { MouseDownOwner } from "../MouseDownOwner";
import { FuncCell } from "../cell/FuncCell";
import { GridMouseEvent, InteractionOptions, createGrid } from "../common";
import { GU, GridCoordinate } from "../constants";
import { GridModifer } from "../engine/GridModifier";
import { CellFlexContainer } from "../layout/CellFlexContainer";
import { CellFlexDirection, CellFlexElement } from "../layout/CellFlexTypes";
import { CellRuleCanvas } from "../layout/CellRuleCanvas";
import { INamedLayout } from "../layout/INamedLayout";
import { LayoutBinding } from "../layout/LayoutBinding";
import { RuleElement } from "../layout/RuleElement";
import { getLayout } from "../layout/layout_registry";
import { newCellLayoutFromJson } from "../layout/serialization";
import { ArrayGrid } from "./ArrayGrid";
import { Subgrid } from "./Subgrid";
import { addGrid } from "./GridListGrid";
import { RuleGrid } from "./RuleGrid";
import { addRuleGrid } from "./RuleListGrid";

let _ruleContainer = new CellFlexContainer(CellFlexDirection.Column, 'rules');
export function addRule()
{
    console.debug("addRule")
    let newRuleLayout = new RuleElement();
    newRuleLayout.addBeforeCanvas(new CellRuleCanvas());
    newRuleLayout.addAfterCanvas(new CellRuleCanvas());
    let ruleContainer = getLayout('rules') as CellFlexContainer
    ruleContainer.addElement(newRuleLayout)
    let ruleGrid = new RuleGrid(25 as GU, 25 as GU);
    addGrid(ruleGrid);
    addRuleGrid(ruleGrid);
}
for (let i: number = 0; i < 4; i++)
{
    addRule()
}

export class RulesViewGrid extends ArrayGrid implements MouseDownOwner
{
    public backupGrid: FuncCell[][];

    backupGridLayouts: {[index: string]: LayoutBinding} = {};
    inactiveGridLayouts: {[index: string]: LayoutBinding} = {};
    activeGridLayouts: {[index: string]: LayoutBinding} = {};

    mouseDownCanvas: CellRuleCanvas|null = null;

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

    getValidInteractions(gu_x: GU, gu_y: GU): InteractionOptions {
        let rules = this.activeGridLayouts["rules"];
        let rulesContainer = rules.layout as CellFlexContainer
        let validInteractions = InteractionOptions.None;
        let gridCoordinate = {gX: gu_x, gY: gu_y};
        rulesContainer.forElementsDepthFirst((element: CellFlexElement) => {
            let flexibleLayout = this.activeGridLayouts[element.name]
            if (flexibleLayout && flexibleLayout.bindingBoundary.contains(gridCoordinate))
            {
                if (element.name.startsWith("ruleCanvas"))
                {
                    let layoutBinding = this.activeGridLayouts[element.name];
                    validInteractions = (layoutBinding.layout as CellRuleCanvas).getValidLayoutInteractions(this, layoutBinding.bindingBoundary, gridCoordinate);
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
        rulesContainer.forElementsDepthFirst((element: CellFlexElement) => {
            let flexibleLayout = this.activeGridLayouts[element.name]
            console.debug("RuleGrid.onMouseDown checking " + element.name, flexibleLayout)
            if (flexibleLayout && flexibleLayout.bindingBoundary.contains(gridCoordinate))
            {
                console.debug("RuleGrid.onMouseDown contains " + element.name)
                if (element.name.startsWith("ruleCanvas"))
                {
                    console.debug('RuleGrid.onMouseDown found ' +  element.name)
                    let layoutBinding = this.activeGridLayouts[element.name];
                    let ruleCanvas = layoutBinding.layout as CellRuleCanvas;
                    this.mouseDownCanvas = ruleCanvas.onLayoutMouseDown(this, layoutBinding.bindingBoundary, gridCoordinate)
                    return false;
                }
            }
            return true;
        });
        if (this.mouseDownCanvas !== null)
        {
            console.debug("RuleGrid.onMouseDown Returning this as owner")
            return this;
        }
        return null;
    }

    onMouseMove(coordinate: GridCoordinate): void {
        if (this.mouseDownCanvas === null)
        {
            console.error("RuleGrid.onMouseMove called but mouseDownCanvas not set");
            return;
        }
        let mouseDownBinding = this.activeGridLayouts[this.mouseDownCanvas.name];
        if (mouseDownBinding === undefined)
        {
            console.error("RuleGrid.onMouseMove called but no activeGridLayout found for mouseDownCanvas", this.mouseDownCanvas)
            return;
        }
        let cellRuleCoordinate = mouseDownBinding.bindingBoundary.toInternalCoordinate(coordinate)
        this.mouseDownCanvas.onLayoutMouseMove(this, mouseDownBinding.bindingBoundary, coordinate);
    }

    onMouseUp(coordinate: GridCoordinate): void {
        console.debug("RuleGrid.onMouseUp()", coordinate);
        if (this.mouseDownCanvas === null)
        {
            console.error("RuleGrid.onMouseUp called but mouseDownCanvas not set");
            return;
        }
        let mouseDownBinding = this.activeGridLayouts[this.mouseDownCanvas.name];
        if (mouseDownBinding === undefined)
        {
            console.error("RuleGrid.onMouseUp called but no activeGridLayout found for mouseDownCanvas", this.mouseDownCanvas)
            return;
        }
        this.mouseDownCanvas.onLayoutMouseUp(this, mouseDownBinding.bindingBoundary, coordinate);
    }
}