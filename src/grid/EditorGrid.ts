import { ArrayGrid } from "./ArrayGrid";
import { IconCell } from "../cell/IconCell";
import { RectCell } from "../cell/RectCell";
import { CellRectBoundary } from "../CellRectBoundary";
import { COLOR_GREY, GRID_WIDTH, GRID_HEIGHT, createGrid, GU, findMatches } from "../common";
import { CellFlexContainer } from "../layout/CellFlexContainer";
import { CellFlexDirection, CellFlexElement } from "../layout/CellFlexTypes";
import { CellRuleCanvas } from "../layout/CellRuleCanvas";
import { SingleCell } from "../layout/SingleCell";
import { Subgrid } from "./Subgrid";
import { GridModifer } from "../engine/GridModifier";
import { Cell } from "../cell/Cell";
import { SubgridContainer } from "../layout/SubgridContainer";
import { MouseMoveGrid } from "./MouseMoveGrid";
import { RuleElement } from "../layout/RuleElement";
import { MatchIterator } from "./utils";
import { SingleKeyDownGrid } from "./SingleKeyDownGrid";
import { Grid } from "./Grid";
import { MatchDefinition } from "../engine/MatchDefinition";
import { newCellLayoutFromJson } from "../layout/serialization";
import { LayoutBinding } from "../layout/LayoutBinding";
import { CellLayout } from "../layout/CellLayout";
import { clearLayoutRegistry, getLayout, logRegistry } from "../layout/layout_registry";
import { INamedLayout } from "../layout/INamedLayout";

let _editorContainer = new CellFlexContainer(CellFlexDirection.Column, "editor");
let _topRowContainer = new CellFlexContainer(CellFlexDirection.Row);
_editorContainer.addElement(_topRowContainer);

_topRowContainer.addElement(new SingleCell(new RectCell("white", "white")));

let _mouseMapContainer = new CellFlexContainer(CellFlexDirection.Row, "mouseMappings");
_mouseMapContainer.addElement(new SingleCell(new IconCell(COLOR_GREY, 'pencilTool')))
                 .addElement(new SingleCell(new RectCell(COLOR_GREY, "black")))
                 .addElement(new SingleCell(new RectCell(COLOR_GREY, "blue")))
                 .addElement(new SingleCell(new RectCell(COLOR_GREY, "white")))
_topRowContainer.addElement(_mouseMapContainer)
_topRowContainer.addElement(new SingleCell(new RectCell("white", "white"))) // Padding

let _toolOptionContainer = new CellFlexContainer(CellFlexDirection.Row, "toolOptions")
_toolOptionContainer.addElement(new SingleCell(new IconCell(COLOR_GREY, "pencilTool")))
                   .addElement(new SingleCell(new IconCell(COLOR_GREY, "borderTool")))
                   .addElement(new SingleCell(new IconCell(COLOR_GREY, "dropper")))
_topRowContainer.addElement(_toolOptionContainer);
_topRowContainer.addElement(new SingleCell(new RectCell("white", "white"))) // Padding

let _palleteContainer = new CellFlexContainer(CellFlexDirection.Row, "pallete")
_palleteContainer.addElement(new SingleCell(new RectCell(COLOR_GREY, "black")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "white")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "red")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "green")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "blue")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "yellow")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "pink")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "cyan")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, COLOR_GREY)))
                .addElement(new SingleCell(new IconCell(COLOR_GREY, "centerDot")));
_topRowContainer.addElement(_palleteContainer);
_topRowContainer.addElement(new SingleCell(new RectCell("white", "white")));

let _clearButtonContainer = new CellFlexContainer(CellFlexDirection.Row, "clearButton")
_clearButtonContainer.addElement(new SingleCell(new IconCell(COLOR_GREY, "bin")));
_topRowContainer.addElement(_clearButtonContainer)

for (var i = 0; i < 12; i++)
{
    _topRowContainer.addElement(new SingleCell(new RectCell("white", "white"))) // Padding
}
let _saveButtonContainer = new CellFlexContainer(CellFlexDirection.Row, "saveButton")
_saveButtonContainer.addElement(new SingleCell(new IconCell(COLOR_GREY, "saveIcon")));
_topRowContainer.addElement(_saveButtonContainer);
_topRowContainer.addElement(new SingleCell(new RectCell("white", "white"))) // Padding

let _openSaveStateContainer = new CellFlexContainer(CellFlexDirection.Row, "openSaveStateButton")
_openSaveStateContainer.addElement(new SingleCell(new IconCell(COLOR_GREY, "openFileIcon")));
_topRowContainer.addElement(_openSaveStateContainer)
_topRowContainer.addElement(new SingleCell(new RectCell("white", "white"))) // Padding


_editorContainer.addElement(new SingleCell(new RectCell("white", "white"))) // Padding

let _aboveGridRow = new CellFlexContainer(CellFlexDirection.Row);
_editorContainer.addElement(_aboveGridRow);
let _gridTabsRow = new CellFlexContainer(CellFlexDirection.Row, "gridTabsRow");
_aboveGridRow.addElement(_gridTabsRow)
// TODO: ensure the grid tabs are reloaded properly when loading state
export function addGridTab(iconCell: IconCell)
{
    let gridTabsRow = getLayout('gridTabsRow') as CellFlexContainer
    gridTabsRow.addElement(new SingleCell(new RectCell("white", "white")));
    gridTabsRow.addElement(new SingleCell(iconCell, iconCell.imageId + "Tab"));
}

addGridTab(new IconCell("green", "paintCanvas"));
addGridTab(new IconCell(COLOR_GREY, "mouseMove"));
addGridTab(new IconCell(COLOR_GREY, "wKey"));
addGridTab(new IconCell(COLOR_GREY, "sKey"));
addGridTab(new IconCell(COLOR_GREY, "aKey"));
addGridTab(new IconCell(COLOR_GREY, "dKey"))

_aboveGridRow.addElement(new SingleCell(new RectCell("white", "white")))
_aboveGridRow.addElement(new SingleCell(new IconCell("cyan", "plusBox", "cyan"), "addGridButton"))

let contentContainer = new CellFlexContainer(CellFlexDirection.Row);
_editorContainer.addElement(contentContainer);

let _gridComponents = new CellFlexContainer(CellFlexDirection.Column);
_gridComponents.addElement(new SingleCell(new RectCell("white", "white")));
_gridComponents.addElement(new SingleCell(new IconCell("green", "coreData"), "coreDataDimension"));
_gridComponents.addElement(new SingleCell(new RectCell("white", "white")));
_gridComponents.addElement(new SingleCell(new IconCell(COLOR_GREY, "iconIcon"), "iconDimension"));
contentContainer.addElement(_gridComponents);

let subgridLookup: {[index: string]: Subgrid} = {}

export function addGrid(grid: Grid, subgrid: Subgrid | undefined = undefined)
{
    if (subgrid === undefined)
    {
        subgrid = new Subgrid(grid, new CellRectBoundary(0 as GU, 0 as GU, paintGrid.gu_width, paintGrid.gu_height));
    }
    subgridLookup[grid.id] = subgrid;
}

export const MAIN_GRID_HEIGHT: GU = 37 as GU;
export const MAIN_GRID_WIDTH: GU = 35 as GU;
export let paintGrid = new ArrayGrid(
    'paintCanvas',
    MAIN_GRID_WIDTH, MAIN_GRID_HEIGHT,
    (gX: number, gY: number) => new RectCell(COLOR_GREY, "white")
);

let paintSubgrid = new Subgrid(paintGrid, new CellRectBoundary(0 as GU, 0 as GU, paintGrid.gu_width, paintGrid.gu_height));
addGrid(paintGrid, paintSubgrid);

let mouseMoveGrid = MouseMoveGrid.getInstance();
let mouseMoveSubgrid = new Subgrid(mouseMoveGrid, new CellRectBoundary(1 as GU, 3 as GU, paintGrid.gu_width, paintGrid.gu_height));
addGrid(mouseMoveGrid, mouseMoveSubgrid);

addGrid(SingleKeyDownGrid.getKeyDownGridFor("w"));
addGrid(SingleKeyDownGrid.getKeyDownGridFor("s"));
addGrid(SingleKeyDownGrid.getKeyDownGridFor("a"));
addGrid(SingleKeyDownGrid.getKeyDownGridFor("d"));

let _mainContainer = new SubgridContainer("main", paintSubgrid);

contentContainer.addElement(_mainContainer);
contentContainer.addElement(new SingleCell(new RectCell("white", "white"))) // Padding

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
debugContainer.addElement(new SingleCell(new IconCell("green", "play")))
debugContainer.addElement(new SingleCell(new IconCell(COLOR_GREY, "pause")))
debugContainer.addElement(new SingleCell(new IconCell(COLOR_GREY, "step")))
ruleToolsRow.addElement(debugContainer);
ruleToolsRow.addElement(new SingleCell(new RectCell("white", "white")));
ruleToolsRow.addElement(new SingleCell(new IconCell(COLOR_GREY, "plusBox", "cyan"), "addRuleButton"));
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

export class EditorGrid extends ArrayGrid
{
    public backupGrid: Cell[][];

    backupGridLayouts: {[index: string]: LayoutBinding} = {};
    inactiveGridLayouts: {[index: string]: LayoutBinding} = {};
    activeGridLayouts: {[index: string]: LayoutBinding} = {};

    constructor(public gu_width: GU,
                public gu_height: GU)
    {
        super("editor", gu_width, gu_height, (gX, gY) => new RectCell("white", "white"))
        // Register the editor so it can be saved to disk
        addGrid(this, new Subgrid(this, new CellRectBoundary(0 as GU, 0 as GU, gu_width, gu_height)))
        let editorContainer: CellFlexContainer = getLayout('editor') as CellFlexContainer
        editorContainer.updateGrid(this.inactiveGrid, {}, this.activeGrid, 0 as GU, 0 as GU, this.activeGridLayouts)
        editorContainer.updateGrid(this.activeGrid, this.activeGridLayouts, this.inactiveGrid, 0 as GU, 0 as GU, this.inactiveGridLayouts)
        this.backupGrid = createGrid(gu_width, gu_height, (gX, gY) => new RectCell("white", "white"))
    }

    matches(matchDefinitions: MatchDefinition[]): (() => MatchIterator)[] {
        // Currently only allow rules to apply to the main area
        // because the co
        let mainLayout = this.activeGridLayouts["main"]
        let mainAreaBoundary = mainLayout ? mainLayout.bindingBoundary: undefined;
        return findMatches(this, matchDefinitions, mainAreaBoundary, mainAreaBoundary);
    }

    copyActiveToInactive(): void {
        // TODO: update the editor using the containers
        this.backupGridLayouts = this.inactiveGridLayouts;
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
                let cell = this.cellAt(gu_x, gu_y);
                if (cell instanceof RectCell)
                {
                    cell.borderColour = "white"
                    cell.fillColour = "white"
                }
                else
                {
                    this.update(gu_x, gu_y, new RectCell("white", "white"));
                }
                gu_y++;
            }
        }
    }

    selectedSubgrid(): Subgrid
    {
        let selectedGrid: Subgrid = undefined;
        this.forEachInBox(this.activeGridLayouts["gridTabsRow"].bindingBoundary, (gx: GU, gY: GU, cell: Cell) =>
        {
            if (cell instanceof IconCell && cell.borderColour === "green")
            {
                if (selectedGrid !== undefined)
                {
                    console.warn("Two active grids found on editor");
                }
                else
                {
                    selectedGrid = subgridLookup[cell.imageId]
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
                this.backupGrid[x][y] = this.inactiveGrid[x][y].clone();
            }
        }
        let mainContainer = getLayout("main") as SubgridContainer
        mainContainer.subgrid = this.selectedSubgrid();
        // Clear the cells outside the bounds of the layed out components
        // on the editor (dirty data can remain after resizing)
        super.applyRules(gridModifiers)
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
                this.activeGrid[gX][gY] = jsonData[gX][gY].clone();
                this.inactiveGrid[gX][gY] = jsonData[gX][gY].clone();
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