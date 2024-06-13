import { ArrayGrid } from "./ArrayGrid";
import { FuncCell } from "../cell/FuncCell";
import { CellRectBoundary } from "../CellRectBoundary";
import { createGrid, findMatches } from "../common";
import { COLOR_GREY, GRID_WIDTH, GRID_HEIGHT, GU } from "../constants";
import { CellFlexContainer } from "../layout/CellFlexContainer";
import { CellFlexDirection } from "../layout/CellFlexTypes";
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
import { addGrid, getSubgridById, MAIN_GRID_HEIGHT, MAIN_GRID_WIDTH } from "./grid_provider";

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
                .addElement(new SingleCell(FuncCell.forFilledCell(COLOR_GREY, "cyan")))
                .addElement(new SingleCell(FuncCell.forFilledCell(COLOR_GREY, COLOR_GREY)))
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
    gridTabsRow.addElement(new SingleCell(FuncCell.forFilledCell("white", "white")));
    gridTabsRow.addElement(new SingleCell(iconCell, iconCell.getImageId() + "Tab"));
}

addGridTab(FuncCell.forImageCell(COLOR_GREY, "rulesList"));
addGridTab(FuncCell.forImageCell(COLOR_GREY, "mouseMove"));
addGridTab(FuncCell.forImageCell(COLOR_GREY, "wKey"));
addGridTab(FuncCell.forImageCell(COLOR_GREY, "sKey"));
addGridTab(FuncCell.forImageCell(COLOR_GREY, "aKey"));
addGridTab(FuncCell.forImageCell(COLOR_GREY, "dKey"))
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


let paintSubgrid = new Subgrid(paintGrid, new CellRectBoundary(0 as GU, 0 as GU, paintGrid.gu_width, paintGrid.gu_height));
addGrid(paintGrid, paintSubgrid);
// TODO: if we adjust this we had better have improved handling for running rules as
//       I'm sure if we have 1000 rules we are probably already running very slow
//       with the established setup
export const MAX_RULES: GU = 1000 as GU;

export let rulesGrid = new ArrayGrid(
    'rulesList',
    MAIN_GRID_WIDTH, MAX_RULES,
    (gX: number, gY: number) => FuncCell.forFilledCell(COLOR_GREY, "white")
);
// Do we need to make this scrollable or something so that it can fit in the editor area
let rulesSubgrid = new Subgrid(rulesGrid, new CellRectBoundary(0 as GU, 0 as GU, rulesGrid.gu_width, rulesGrid.gu_height))
addGrid(rulesGrid, rulesSubgrid);

let mouseMoveGrid = MouseMoveGrid.getInstance();
let mouseMoveSubgrid = new Subgrid(mouseMoveGrid, new CellRectBoundary(1 as GU, 3 as GU, paintGrid.gu_width, paintGrid.gu_height));
addGrid(mouseMoveGrid, mouseMoveSubgrid);

addGrid(SingleKeyDownGrid.getKeyDownGridFor("w"));
addGrid(SingleKeyDownGrid.getKeyDownGridFor("s"));
addGrid(SingleKeyDownGrid.getKeyDownGridFor("a"));
addGrid(SingleKeyDownGrid.getKeyDownGridFor("d"));

let _mainContainer = new SubgridContainer("main", paintSubgrid);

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
ruleToolsRow.addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, "plusBox", "cyan"), "addRuleButton"));
rulePanel.addElement(ruleToolsRow);

let _ruleContainer = new CellFlexContainer(CellFlexDirection.Column, 'rules');
export function addRule()
{
    console.debug("addRule")
    let newRuleLayout = new RuleElement();
    newRuleLayout.addBeforeCanvas(new CellRuleCanvas());
    newRuleLayout.addAfterCanvas(new CellRuleCanvas());
    let ruleContainer = getLayout('rules') as CellFlexContainer
    ruleContainer.addElement(newRuleLayout)
}
for (let i: number = 0; i < 5; i++)
{
    addRule()
}
rulePanel.addElement(_ruleContainer)
contentContainer.addElement(rulePanel);

export class EditorGrid extends ArrayGrid
{
    public backupGrid: FuncCell[][];

    backupGridLayouts: {[index: string]: LayoutBinding} = {};
    inactiveGridLayouts: {[index: string]: LayoutBinding} = {};
    activeGridLayouts: {[index: string]: LayoutBinding} = {};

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
            if (gu_x < topRight.gX)
            {
                gu_y = bottomLeft.gY;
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
}