import {DEFAULT_SERIALIZATION_VERSION, MAIN_GRID_HEIGHT, MAIN_GRID_WIDTH} from "../constants";
import { ArrayGrid } from "./ArrayGrid";
import { FuncCell } from "../cell/FuncCell";
import { CellRectBoundary } from "../CellRectBoundary";
import { InteractionOptions, createGrid, findMatches } from "../common";
import { COLOR_GREY, GRID_WIDTH, GRID_HEIGHT, GU, GridCoordinate } from "../constants";
import { CellFlexContainer } from "../layout/CellFlexContainer";
import { CellFlexDirection, CellFlexElement } from "../layout/CellFlexTypes";
import { CellRuleCanvas } from "../layout/CellRuleCanvas";
import { SingleCell } from "../layout/SingleCell";
import { Subgrid } from "./Subgrid";
import { GridModifer } from "../engine/GridModifier";
import { SubgridContainer } from "../layout/SubgridContainer";
import { MouseMoveGrid } from "./MouseMoveGrid";
import { RuleElement } from "../layout/RuleElement";
import { generateId, MatchIterator } from "./utils";
import { SingleKeyDownGrid } from "./SingleKeyDownGrid";
import { MatchDefinition } from "../engine/MatchDefinition";
import { newCellLayoutFromJson } from "../layout/serialization";
import { LayoutBinding } from "../layout/LayoutBinding";
import { clearLayoutRegistry, getLayout, logRegistry } from "../layout/layout_registry";
import { INamedLayout } from "../layout/INamedLayout";
import { ScrollableSubgridElement } from "../layout/ScrollableSubgridElement";
import { RulesViewGrid } from "./RulesViewGrid";
import { addGrid, getSubgridById, GridListGrid } from "./GridListGrid"
import { MouseDownOwner } from "../MouseDownOwner";
import { Grid } from "./Grid";
import { ILayoutMouseDownOwner } from "../layout/ILayoutMouseDownOwner";
import { MouseInterpolateGrid } from "./MouseInterpolateGrid";
import { MouseButtonGrid } from "./MouseButtonGrid";
import { DragAndDropGrid } from "./DragAndDropGrid";
import { AllBlackGrid } from "./AllBlackGrid";

let _editorContainer = new CellFlexContainer(CellFlexDirection.Column, "editor");
let _topRowContainer = new CellFlexContainer(CellFlexDirection.Row);
_editorContainer.addElement(_topRowContainer);

_topRowContainer.addElement(new SingleCell(FuncCell.forFilledCell("white", "white")));

let _mouseMapContainer = new CellFlexContainer(CellFlexDirection.Row, "mouseMappings");
_mouseMapContainer.addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, 'pencilTool')))
                 .addElement(new SingleCell(FuncCell.forFilledCell(COLOR_GREY, "black")))
                 .addElement(new SingleCell(FuncCell.forFilledCell(COLOR_GREY, "blue")))
                 .addElement(new SingleCell(FuncCell.forFilledCell(COLOR_GREY, "white")))
_topRowContainer.addElement(_mouseMapContainer)
_topRowContainer.addElement(new SingleCell(FuncCell.forFilledCell("white", "white"))) // Padding

let _toolOptionContainer = new CellFlexContainer(CellFlexDirection.Row, "toolOptions")
_toolOptionContainer.addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, "pencilTool")))
                   .addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, "borderTool")))
                   .addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, "textTool")))
                   .addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, "dropper")))
_topRowContainer.addElement(_toolOptionContainer);
_topRowContainer.addElement(new SingleCell(FuncCell.forFilledCell("white", "white"))) // Padding

let _palleteContainer = new CellFlexContainer(CellFlexDirection.Row, "pallete")
_palleteContainer.addElement(new SingleCell(FuncCell.forFilledCell(COLOR_GREY, "black")))
                .addElement(new SingleCell(FuncCell.forFilledCell(COLOR_GREY, "white")))
                .addElement(new SingleCell(FuncCell.forFilledCell(COLOR_GREY, "red")))
                .addElement(new SingleCell(FuncCell.forFilledCell(COLOR_GREY, "green")))
                .addElement(new SingleCell(FuncCell.forFilledCell(COLOR_GREY, "blue")))
                .addElement(new SingleCell(FuncCell.forFilledCell(COLOR_GREY, "yellow")))
                .addElement(new SingleCell(FuncCell.forFilledCell(COLOR_GREY, "pink")))
                .addElement(new SingleCell(FuncCell.forFilledCell(COLOR_GREY, "purple")))
                .addElement(new SingleCell(FuncCell.forFilledCell(COLOR_GREY, "cyan")))
                .addElement(new SingleCell(FuncCell.forFilledCell(COLOR_GREY, COLOR_GREY)))
                .addElement(new SingleCell(FuncCell.forFilledCell(COLOR_GREY, "#bda93c")))
                .addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, "centerDot")));
_topRowContainer.addElement(_palleteContainer);
_topRowContainer.addElement(new SingleCell(FuncCell.forFilledCell("white", "white")));

let _clearButtonContainer = new CellFlexContainer(CellFlexDirection.Row, "clearButton")
_clearButtonContainer.addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, "bin")));
_topRowContainer.addElement(_clearButtonContainer)

for (var i = 0; i < 12; i++)
{
    _topRowContainer.addElement(new SingleCell(FuncCell.forFilledCell("white", "white"))) // Padding
}
let _saveButtonContainer = new CellFlexContainer(CellFlexDirection.Row, "saveButton")
_saveButtonContainer.addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, "saveIcon")));
_topRowContainer.addElement(_saveButtonContainer);
_topRowContainer.addElement(new SingleCell(FuncCell.forFilledCell("white", "white"))) // Padding

let _openSaveStateContainer = new CellFlexContainer(CellFlexDirection.Row, "openSaveStateButton")
_openSaveStateContainer.addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, "openFileIcon")));
_topRowContainer.addElement(_openSaveStateContainer)
_topRowContainer.addElement(new SingleCell(FuncCell.forFilledCell("white", "white"))) // Padding


_editorContainer.addElement(new SingleCell(FuncCell.forFilledCell("white", "white"))) // Padding

let _aboveGridRow = new CellFlexContainer(CellFlexDirection.Row);
_editorContainer.addElement(_aboveGridRow);
let _gridTabsRow = new CellFlexContainer(CellFlexDirection.Row, "gridTabsRow");
_aboveGridRow.addElement(_gridTabsRow)
// TODO: ensure the grid tabs are reloaded properly when loading state
export function addGridTab(iconCell: FuncCell)
{
    let gridTabsRow = getLayout('gridTabsRow') as CellFlexContainer
    let gridTab = new CellFlexContainer(CellFlexDirection.Row, "gridTab_" + iconCell.getImageId());
    gridTab.addElement(new SingleCell(FuncCell.forFilledCell("white", "white")));
    gridTab.addElement(new SingleCell(iconCell, "gridTabIcon_" + iconCell.getImageId()));
    if (iconCell.getImageId() !== "gridList")
    {
        gridTab.addElement(new SingleCell(FuncCell.forImageCell("cyan", "crossBox", "cyan")));
    }
    gridTabsRow.addElement(gridTab);
}

addGridTab(FuncCell.forImageCell(COLOR_GREY, "gridList"));
addGridTab(FuncCell.forImageCell(COLOR_GREY, "mouseMove"));
addGridTab(FuncCell.forImageCell(COLOR_GREY, "wKey"));
addGridTab(FuncCell.forImageCell(COLOR_GREY, "sKey"));
addGridTab(FuncCell.forImageCell(COLOR_GREY, "aKey"));
addGridTab(FuncCell.forImageCell(COLOR_GREY, "dKey"));
addGridTab(FuncCell.forImageCell("green", "paintCanvas"));

_aboveGridRow.addElement(new SingleCell(FuncCell.forFilledCell("white", "white")))
_aboveGridRow.addElement(new SingleCell(FuncCell.forImageCell("cyan", "plusBox", "cyan"), "addGridButton"))

let contentContainer = new CellFlexContainer(CellFlexDirection.Row);
_editorContainer.addElement(contentContainer);

let _gridComponents = new CellFlexContainer(CellFlexDirection.Column);
_gridComponents.addElement(new SingleCell(FuncCell.forFilledCell("white", "white")));
_gridComponents.addElement(new SingleCell(FuncCell.forImageCell("green", "coreData"), "coreDataDimension"));
_gridComponents.addElement(new SingleCell(FuncCell.forFilledCell("white", "white")));
_gridComponents.addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, "iconIcon"), "iconDimension"));
contentContainer.addElement(_gridComponents);



export let paintGrid = new ArrayGrid(
    'paintCanvas',
    MAIN_GRID_WIDTH, MAIN_GRID_HEIGHT,
    (gX: number, gY: number) => FuncCell.forFilledCell(COLOR_GREY, "white")
);

addGrid(GridListGrid.getInstance())
let paintSubgrid = new Subgrid(paintGrid, new CellRectBoundary(0 as GU, 0 as GU, paintGrid.gu_width, paintGrid.gu_height));
addGrid(paintGrid, paintSubgrid);

export let rulesArrayGrid = new RulesViewGrid(100 as GU, 200 as GU);

let rulesArraySubgrid = new Subgrid(rulesArrayGrid, new CellRectBoundary(0 as GU, 0 as GU, rulesArrayGrid.gu_width, rulesArrayGrid.gu_height))
addGrid(rulesArrayGrid, rulesArraySubgrid);

let mouseMoveGrid = MouseMoveGrid.getInstance();
let mouseMoveSubgrid = new Subgrid(mouseMoveGrid, new CellRectBoundary(1 as GU, 3 as GU, paintGrid.gu_width, paintGrid.gu_height));
addGrid(mouseMoveGrid, mouseMoveSubgrid);

let mouseInterpolateGrid = MouseInterpolateGrid.getInstance();
let mouseInterpolateSubgrid = new Subgrid(mouseInterpolateGrid, new CellRectBoundary(1 as GU, 3 as GU, paintGrid.gu_width, paintGrid.gu_height));
addGrid(mouseInterpolateGrid, mouseInterpolateSubgrid);

addGrid(SingleKeyDownGrid.getKeyDownGridFor("w"));
addGrid(SingleKeyDownGrid.getKeyDownGridFor("s"));
addGrid(SingleKeyDownGrid.getKeyDownGridFor("a"));
addGrid(SingleKeyDownGrid.getKeyDownGridFor("d"));
addGrid(MouseButtonGrid.getButtonDownGridFor(1));
addGrid(MouseButtonGrid.getButtonDownGridFor(2));
addGrid(MouseButtonGrid.getButtonDownGridFor(3));
addGrid(AllBlackGrid.getInstance());

let searchGrid = new ArrayGrid("searchGrid", 4 as GU, 100 as GU, (gx: GU, gy: GU) => FuncCell.forFilledCell(COLOR_GREY, "white"));
addGrid(searchGrid);

let _mainContainer = new SubgridContainer("main", paintSubgrid, new CellRectBoundary(0 as GU, 0 as GU, MAIN_GRID_WIDTH, MAIN_GRID_HEIGHT));

contentContainer.addElement(_mainContainer);
contentContainer.addElement(new SingleCell(FuncCell.forFilledCell("white", "white"))) // Padding

let rulePanel = new CellFlexContainer(CellFlexDirection.Column, "rulePanel");

let ruleToolsRow = new CellFlexContainer(CellFlexDirection.Row, "ruleToolsRow");
let debugContainer = new CellFlexContainer(CellFlexDirection.Row, "debugTools");

export enum DebugOptions
{
    // Note these are expected to align with the offsets in the debugContainer below
    Play = 0,
    Pause = 1,
    Step = 2
}
debugContainer.addElement(new SingleCell(FuncCell.forImageCell("green", "play")))
debugContainer.addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, "pause")))
debugContainer.addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, "step")))
ruleToolsRow.addElement(debugContainer);
ruleToolsRow.addElement(new SingleCell(FuncCell.forFilledCell("white", "white")));

let copyContainer = new CellFlexContainer(CellFlexDirection.Row, "copyTools");
copyContainer.addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, "copy", "cyan"), "copyButton"));
copyContainer.addElement(new SingleCell(FuncCell.forFilledCell(COLOR_GREY, "white"), "copyTarget"));
copyContainer.addElement(new SingleCell(FuncCell.forFilledCell("white", "white"), "copyDropLeft"));
ruleToolsRow.addElement(copyContainer)


ruleToolsRow.addElement(new SingleCell(FuncCell.forImageCell("white", "filter", "white")));
let ruleFilterOptions = new CellFlexContainer(CellFlexDirection.Row, "ruleFilterOptions")
ruleFilterOptions.addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, "read", "white")))
ruleFilterOptions.addElement(new SingleCell(FuncCell.forImageCell("green", "write", "white")))
ruleToolsRow.addElement(ruleFilterOptions)
ruleToolsRow.addElement(new SingleCell(FuncCell.forFilledCell("white", "white")));

ruleToolsRow.addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, "refOneToOne", "cyan")));
ruleToolsRow.addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, "refOneToMany", "cyan")));
ruleToolsRow.addElement(new SingleCell(FuncCell.forFilledCell("white", "white")));

ruleToolsRow.addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, "plusBox", "cyan"), "addRuleButton"));
rulePanel.addElement(ruleToolsRow);

rulePanel.addElement(new SingleCell(FuncCell.forFilledCell("white", "white")));

let ruleGridElement = new ScrollableSubgridElement(
     "ruleGridElement",
     new CellRectBoundary(0 as GU, 0 as GU, 20 as GU, MAIN_GRID_HEIGHT - 2 as GU),
     rulesArrayGrid);

//rulePanel.addElement(_ruleContainer)
rulePanel.addElement(ruleGridElement)

contentContainer.addElement(rulePanel);

export class EditorGrid extends ArrayGrid implements MouseDownOwner
{
    public backupGrid: FuncCell[][];

    backupGridLayouts: {[index: string]: LayoutBinding} = {};
    inactiveGridLayouts: {[index: string]: LayoutBinding} = {};
    activeGridLayouts: {[index: string]: LayoutBinding} = {};

    ruleSubgridMouseDown: ScrollableSubgridElement|null = null;
    mouseDownLayoutId: string = "";

    constructor(public gu_width: GU,
                public gu_height: GU)
    {
        super("editor", gu_width, gu_height, (gX, gY) => FuncCell.forFilledCell("white", "white"))
        // Register the editor so it can be saved to disk
        addGrid(this, new Subgrid(this, new CellRectBoundary(0 as GU, 0 as GU, gu_width, gu_height)))
        let editorContainer: CellFlexContainer = getLayout('editor') as CellFlexContainer
        editorContainer.updateGrid(this.inactiveGrid, {}, this.activeGrid, 0 as GU, 0 as GU, this.activeGridLayouts)
        editorContainer.updateGrid(this.activeGrid, this.activeGridLayouts, this.inactiveGrid, 0 as GU, 0 as GU, this.inactiveGridLayouts)
        this.backupGrid = createGrid(gu_width, gu_height, (gX, gY) => FuncCell.forFilledCell("white", "white"))
    }

    matches(matchDefinitions: MatchDefinition[]): (() => MatchIterator)[] {
        // Currently only allow rules to apply to the main area
        // because the co
        let mainLayout = this.activeGridLayouts["main"]
        let mainAreaBoundary = mainLayout ? mainLayout.bindingBoundary: undefined;
        return findMatches(this, matchDefinitions, mainAreaBoundary, mainAreaBoundary);
    }

    applyFlexUpdatesToInactive(): void {
        let editorContainer: CellFlexContainer = getLayout('editor') as CellFlexContainer
        let editorSubgrid = editorContainer.updateGrid(
            this.activeGrid, this.activeGridLayouts,
            this.inactiveGrid, 0 as GU, 0 as GU, this.inactiveGridLayouts)
        let bottomLeft = editorSubgrid.bottomLeft();
        let topRight = editorSubgrid.topRight();
        for (let gu_x: GU = 0 as GU; gu_x < GRID_WIDTH; gu_x++)
        {
            let gu_y = 0 as GU;
            if (gu_x <= topRight.gX)
            {
                gu_y = bottomLeft.gY + 1 as GU;
            }
            while (gu_y < GRID_HEIGHT)
            {
                let cell = this.inactiveGrid[gu_x][gu_y];
                this.inactiveGrid[gu_x][gu_y] = FuncCell.forFilledCell("white", "white");
                gu_y++;
            }
        }
    }

    selectedSubgrid(): Subgrid
    {
        let selectedGrid: Subgrid = undefined;
        this.forEachInBox(this.activeGridLayouts["gridTabsRow"].bindingBoundary, (gx: GU, gY: GU, cell: FuncCell) =>
        {
            if (cell.isImage() && cell.borderColourMatches("green"))
            {
                if (selectedGrid !== undefined)
                {
                    console.warn("Two active grids found on editor");
                }
                else
                {
                    selectedGrid = getSubgridById(cell.getImageId());
                    if (! selectedGrid)
                    {
                        console.warn("Didn't find the selected subgrid defaulting to paintSubgrid")
                        selectedGrid = paintSubgrid;
                    }
                }
            }
        });
        return selectedGrid || paintSubgrid;
    }

    openGridTab(gridId: string): void
    {
        let gridTabsRow = getLayout('gridTabsRow') as CellFlexContainer
        let gridTabLocation: GridCoordinate|null = null;
        gridTabsRow.forElementsDepthFirst((element: CellFlexElement) => {
            if (element.name.startsWith("gridTabIcon_"))
            {
                let iconBinding = this.activeGridLayouts[element.name];
                let iconCell = iconBinding && iconBinding.bindingBoundary.cellFrom(this, 0 as GU, 0 as GU);
                if (iconCell && iconCell.getImageId() == gridId)
                {
                    gridTabLocation = {gX: iconBinding.bindingBoundary.gu_x, gY: iconBinding.bindingBoundary.gu_y}
                }
                else if (iconCell && iconCell.borderColourMatches("green"))
                {
                    this.update(
                        iconBinding.bindingBoundary.gu_x, iconBinding.bindingBoundary.gu_y,
                        iconCell.withUpdatedBorderColour(COLOR_GREY));
                }
            }
            return true;
        });
        if (gridTabLocation)
        {
            let gridTabCell = this.cellAt(gridTabLocation.gX, gridTabLocation.gY);
            this.update(gridTabLocation.gX, gridTabLocation.gY, gridTabCell.withUpdatedBorderColour("green"));
            return;
        }
        // Grid tab doesn't exist so add it with the tab selected
        addGridTab(FuncCell.forImageCell("green", gridId));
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
        let mainContainer = getLayout("main") as SubgridContainer
        mainContainer.subgrid = this.selectedSubgrid();
        let dropLeftLayout = this.activeGridLayouts["copyDropLeft"]
        if (DragAndDropGrid.getInstance().is_dragging())
        {
            dropLeftLayout.bindingBoundary.update(this, 0 as GU, 0 as GU, FuncCell.forImageCell("white", "dropLeft", "white"));
        }
        else
        {
            dropLeftLayout.bindingBoundary.update(this, 0 as GU, 0 as GU, FuncCell.forFilledCell("white", "white"));
        }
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
        let editorJson = super.toJson();
        if (editorJson.state.activeGridLayouts || editorJson.state.inactiveGridLayouts)
        {
            console.error("Unexpected parameter(s) found activeGridLayouts or inactiveGridLayouts in existing state", editorJson);
            throw "Unexpected parameter(s) found activeGridLayouts or inactiveGridLayouts in existing state";
        }
        editorJson.className = "EditorGrid"
        let activeGridLayoutsJson: {[name: string]: any} = {};
        // TODO: if we just save the editor layout is that enough and we can then reload the active / inactive grid layouts
        // from that as a base?
        editorJson.state.editorContainer = (getLayout('editor') as CellFlexContainer).toJson();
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
        editorJson.state.activeGridLayouts = activeGridLayoutsJson;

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
        editorJson.state.inactiveGridLayouts = inactiveGridLayoutsJson;

        return editorJson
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
        clearLayoutRegistry();
        console.log("editorContainer", newCellLayoutFromJson(version, jsonData.editorContainer) as CellFlexContainer)
        logRegistry()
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
        let mainLayout = this.activeGridLayouts['main']
        let updateCoordinate: GridCoordinate = {gX: gX, gY: gY}
        if (mainLayout && mainLayout.bindingBoundary.contains(updateCoordinate))
        {
            let internalCoordinate = mainLayout.bindingBoundary.toInternalCoordinate(updateCoordinate)
            this.selectedSubgrid().grid.update(internalCoordinate.gX, internalCoordinate.gY, cell)
            return;
        }
        let ruleGridElement = this.activeGridLayouts["ruleGridElement"];
        if (ruleGridElement && ruleGridElement.bindingBoundary.contains(updateCoordinate))
        {
            console.debug("Updating ScrollableSubgridElement");
            (ruleGridElement.layout as ScrollableSubgridElement).updateCell(ruleGridElement, updateCoordinate, cell);
            return;
        }
        let copyTarget = this.activeGridLayouts["copyTarget"];
        if (copyTarget && copyTarget.bindingBoundary.contains(updateCoordinate))
        {
            console.debug("Updating copyTarget");
            let cellJson = cell.toJson();
            cellJson.state.metaImageId = "copy";
            cellJson.state.backgroundColour = COLOR_GREY;
            this.activeGrid[gX][gY] = FuncCell.fromJson(DEFAULT_SERIALIZATION_VERSION, cellJson.state);
            return;
        }
        this.throwIfOutOfBounds(gX, gY);
        this.activeGrid[gX][gY] = cell;
    }

    getValidInteractions(gX: GU, gY: GU): InteractionOptions {
        let mainLayout = this.activeGridLayouts['main']
        let gridCoordinate: GridCoordinate = {gX: gX, gY: gY}
        if (mainLayout && mainLayout.bindingBoundary.contains(gridCoordinate))
        {
            let interactionCoord = mainLayout.bindingBoundary.toInternalCoordinate({gX: gX, gY: gY});
            return this.selectedSubgrid().grid.getValidInteractions(interactionCoord.gX, interactionCoord.gY);
        }
        let ruleGridElement = this.activeGridLayouts["ruleGridElement"];
        if (ruleGridElement && ruleGridElement.bindingBoundary.contains(gridCoordinate))
        {
            return (ruleGridElement.layout as ScrollableSubgridElement).getValidLayoutInteractions(this, ruleGridElement.bindingBoundary, gridCoordinate);
        }
    }

    onMouseDown(gX: GU, gY: GU): MouseDownOwner|null {
        let mainLayout = this.activeGridLayouts['main']
        let downCoordinate: GridCoordinate = {gX: gX, gY: gY}

        if (mainLayout && mainLayout.bindingBoundary.contains(downCoordinate))
        {
            let owner = (mainLayout.layout as SubgridContainer).onLayoutMouseDown(this, mainLayout.bindingBoundary, downCoordinate);
            if (owner !== null)
            {
                this.mouseDownLayoutId = "main";
                return this;
            }
        }
        let ruleGridElement = this.activeGridLayouts["ruleGridElement"];
        if (ruleGridElement && ruleGridElement.bindingBoundary.contains(downCoordinate))
        {
            let owner = (ruleGridElement.layout as ScrollableSubgridElement).onLayoutMouseDown(this, ruleGridElement.bindingBoundary, downCoordinate);
            if (owner !== null)
            {
                this.mouseDownLayoutId = owner.name;
                return this
            }
        }
        return null;
    }

    onMouseMove(gridCoordinate: GridCoordinate)
    {
        let mouseDownLayout = this.activeGridLayouts[this.mouseDownLayoutId];
        if (this.mouseDownLayoutId === "main" && mouseDownLayout)
        {
            let mainLayout = mouseDownLayout.layout as SubgridContainer;
            mainLayout.onLayoutMouseMove(this, mouseDownLayout.bindingBoundary, gridCoordinate);
        }
        else if (mouseDownLayout && (mouseDownLayout.layout as any).onLayoutMouseMove)
        {
            (mouseDownLayout.layout as any).onLayoutMouseMove(this, mouseDownLayout.bindingBoundary, gridCoordinate);
        }
        else
        {
            console.error("Found unexpected onMouseUp handler", this.mouseDownLayoutId);
        }
    }

    onMouseUp(gridCoordinate: GridCoordinate)
    {
        let mouseDownLayout = this.activeGridLayouts[this.mouseDownLayoutId];
        if (this.mouseDownLayoutId === "main" && mouseDownLayout)
        {
            let mainLayout = mouseDownLayout.layout as SubgridContainer;
            mainLayout.onLayoutMouseUp(this, mouseDownLayout.bindingBoundary, gridCoordinate);
        }
        else if (mouseDownLayout && (mouseDownLayout.layout as any).onLayoutMouseUp)
        {
            (mouseDownLayout.layout as any).onLayoutMouseUp(this, mouseDownLayout.bindingBoundary, gridCoordinate);
        }
        else
        {
            console.error("Found unexpected onMouseUp handler", this.mouseDownLayoutId);
        }
        this.mouseDownLayoutId = "";
    }
}