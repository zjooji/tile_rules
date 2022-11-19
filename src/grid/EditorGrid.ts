import { ArrayGrid } from "./ArrayGrid";import { IconCell } from "../cell/IconCell";
import { RectCell } from "../cell/RectCell";
import { CellRectBoundary } from "../CellRectBoundary";
import { COLOR_GREY, GRID_WIDTH, GRID_HEIGHT, createGrid, GU, findMatches } from "../common";
import { CellFlexContainer, CellFlexDirection } from "../layout/CellFlexContainer";
import { CellRuleCanvas } from "../layout/CellRuleCanvas";
import { SingleCell } from "../layout/SingleCell";
import { MatchResult } from "../engine/MatchResult";
import { Subgrid } from "./Subgrid";
import { GridModifer } from "../engine/GridModifier";
import { Cell, LayoutBinding } from "../cell/Cell";
import { SubgridContainer } from "../layout/SubgridContainer";
import { MouseMoveGrid } from "./MouseMoveGrid";
import { RuleElement } from "../layout/RuleElement";
import { MatchIterator } from "./utils";
import { SingleKeyDownGrid } from "./SingleKeyDownGrid";
import { DragAndDropGrid } from "./DragAndDropGrid";
import { Grid } from "./Grid";
import { CellLayout } from "../layout/CellLayout";
import { MatchDefinition } from "../engine/MatchDefinition";

export let editorContainer = new CellFlexContainer(CellFlexDirection.Column, "editor");
let topRowContainer = new CellFlexContainer(CellFlexDirection.Row);
editorContainer.addElement(topRowContainer);

topRowContainer.addElement(new SingleCell(new RectCell("white", "white")));

let mouseMapContainer = new CellFlexContainer(CellFlexDirection.Row, "mouseMappings");
mouseMapContainer.addElement(new SingleCell(new IconCell(COLOR_GREY, 'pencilTool')))
                 .addElement(new SingleCell(new RectCell(COLOR_GREY, "black")))
                 .addElement(new SingleCell(new RectCell(COLOR_GREY, "blue")))
                 .addElement(new SingleCell(new RectCell(COLOR_GREY, "white")))
topRowContainer.addElement(mouseMapContainer)
topRowContainer.addElement(new SingleCell(new RectCell("white", "white"))) // Padding

let toolOptionContainer = new CellFlexContainer(CellFlexDirection.Row, "toolOptions")
toolOptionContainer.addElement(new SingleCell(new IconCell(COLOR_GREY, "pencilTool")))
                   .addElement(new SingleCell(new IconCell(COLOR_GREY, "borderTool")))
topRowContainer.addElement(toolOptionContainer);
topRowContainer.addElement(new SingleCell(new RectCell("white", "white"))) // Padding

let palleteContainer = new CellFlexContainer(CellFlexDirection.Row, "pallete")
palleteContainer.addElement(new SingleCell(new RectCell(COLOR_GREY, "black")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "white")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "red")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "green")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "blue")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "yellow")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "pink")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "cyan")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, COLOR_GREY)))
                .addElement(new SingleCell(new IconCell(COLOR_GREY, "centerDot")));
topRowContainer.addElement(palleteContainer);
topRowContainer.addElement(new SingleCell(new RectCell("white", "white")));

let clearButtonContainer = new CellFlexContainer(CellFlexDirection.Row, "clearButton")
clearButtonContainer.addElement(new SingleCell(new IconCell(COLOR_GREY, "bin")));
topRowContainer.addElement(clearButtonContainer)

for (var i = 0; i < 13; i++)
{
    topRowContainer.addElement(new SingleCell(new RectCell("white", "white"))) // Padding
}
let saveButtonContainer = new CellFlexContainer(CellFlexDirection.Row, "saveButton")
saveButtonContainer.addElement(new SingleCell(new IconCell(COLOR_GREY, "saveIcon")));
topRowContainer.addElement(saveButtonContainer);

editorContainer.addElement(new SingleCell(new RectCell("white", "white"))) // Padding

let aboveGridRow = new CellFlexContainer(CellFlexDirection.Row);
editorContainer.addElement(aboveGridRow);
let gridTabsRow = new CellFlexContainer(CellFlexDirection.Row, "gridTabsRow");
aboveGridRow.addElement(gridTabsRow)

export function addGridTab(iconCell: IconCell)
{
    gridTabsRow.addElement(new SingleCell(new RectCell("white", "white")));
    gridTabsRow.addElement(new SingleCell(iconCell, iconCell.imageId + "Tab"));
}

addGridTab(new IconCell("green", "paintCanvas"));
addGridTab(new IconCell(COLOR_GREY, "mouseMove"));
addGridTab(new IconCell(COLOR_GREY, "wKey"));
addGridTab(new IconCell(COLOR_GREY, "sKey"));
addGridTab(new IconCell(COLOR_GREY, "aKey"));
addGridTab(new IconCell(COLOR_GREY, "dKey"))

aboveGridRow.addElement(new SingleCell(new RectCell("white", "white")))
aboveGridRow.addElement(new SingleCell(new IconCell("cyan", "plusBox", "cyan"), "addGridButton"))

let contentContainer = new CellFlexContainer(CellFlexDirection.Row);
editorContainer.addElement(contentContainer);

let gridComponents = new CellFlexContainer(CellFlexDirection.Column);
gridComponents.addElement(new SingleCell(new RectCell("white", "white")));
gridComponents.addElement(new SingleCell(new IconCell("green", "coreData"), "coreDataDimension"));
gridComponents.addElement(new SingleCell(new RectCell("white", "white")));
gridComponents.addElement(new SingleCell(new IconCell(COLOR_GREY, "iconIcon"), "iconDimension"));
contentContainer.addElement(gridComponents);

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

let mainContainer = new SubgridContainer("main", paintSubgrid);

contentContainer.addElement(mainContainer);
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

let ruleContainer = new CellFlexContainer(CellFlexDirection.Column, 'rules');
export function addRule()
{
    let newRuleLayout = new RuleElement();
    newRuleLayout.addBeforeCanvas(new CellRuleCanvas());
    newRuleLayout.addAfterCanvas(new CellRuleCanvas());
    ruleContainer.addElement(newRuleLayout)
}
for (let i: number = 0; i < 5; i++)
{
    addRule()
}
rulePanel.addElement(ruleContainer)
contentContainer.addElement(rulePanel);

export function getSubgridByName(name: string)
{
    return subgridLookup[name];
}

export function eachKnownSubgrid(processor_callback: (subgrid: Subgrid) => void)
{
    for (let name in subgridLookup)
    {
        if (! subgridLookup.hasOwnProperty(name))
        {
            continue;
        }
        processor_callback(subgridLookup[name]);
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
        // TODO: update the editorGrid using the containers
        this.backupGridLayouts = this.inactiveGridLayouts;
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
}