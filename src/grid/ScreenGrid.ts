import { ArrayGrid } from "./ArrayGrid";import { IconCell } from "../cell/IconCell";
import { RectCell } from "../cell/RectCell";
import { CellRectBoundary } from "../CellRectBoundary";
import { COLOR_GREY, GRID_WIDTH, GRID_HEIGHT, createGrid } from "../common";
import { CellFlexContainer, CellFlexDirection } from "../layout/CellFlexContainer";
import { CellRuleCanvas } from "../layout/CellRuleCanvas";
import { SingleCell } from "../layout/SingleCell";
import { MatchResult } from "../engine/MatchResult";
import { Subgrid } from "./Subgrid";
import { GridModifer } from "../engine/GridModifier";
import { Cell, LayoutBinding } from "../cell/Cell";
import { MouseMoveGrid } from "./MouseMoveGrid";
import { SubgridContainer } from "../layout/SubgridContainer";

export let screenContainer = new CellFlexContainer(CellFlexDirection.Column, "screen");
let topRowContainer = new CellFlexContainer(CellFlexDirection.Row);
screenContainer.addElement(topRowContainer);
//let mouseMappings = new CellArea(0, 0, 0, 0);
let mouseMapContainer = new CellFlexContainer(CellFlexDirection.Row, "mouseMappings");
mouseMapContainer.addElement(new SingleCell(new IconCell(COLOR_GREY, 'pencilTool')))
                 .addElement(new SingleCell(new RectCell(COLOR_GREY, "black")))
                 .addElement(new SingleCell(new RectCell(COLOR_GREY, "blue")))
                 .addElement(new SingleCell(new RectCell(COLOR_GREY, "white")))
topRowContainer.addElement(mouseMapContainer)
topRowContainer.addElement(new SingleCell(new RectCell("white", "white"))) // Padding
//let toolOptions = new CellArea(0, 0, 0, 0);
let toolOptionContainer = new CellFlexContainer(CellFlexDirection.Row, "toolOptions")
toolOptionContainer.addElement(new SingleCell(new IconCell(COLOR_GREY, "pencilTool")))
                   .addElement(new SingleCell(new IconCell(COLOR_GREY, "borderTool")))
                   .addElement(new SingleCell(new IconCell(COLOR_GREY, "centerDot")))
topRowContainer.addElement(toolOptionContainer);
topRowContainer.addElement(new SingleCell(new RectCell("white", "white"))) // Padding
//let pallete = new CellArea(0, 0, 0, 0);
let palleteContainer = new CellFlexContainer(CellFlexDirection.Row, "pallete")
palleteContainer.addElement(new SingleCell(new RectCell(COLOR_GREY, "black")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "white")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "red")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "green")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "blue")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "yellow")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "pink")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, "cyan")))
                .addElement(new SingleCell(new RectCell(COLOR_GREY, COLOR_GREY)));
topRowContainer.addElement(palleteContainer);
topRowContainer.addElement(new SingleCell(new RectCell("white", "white")));

//let clearButtonGrid = new CellArea(0, 0, 0, 0);
let clearButtonContainer = new CellFlexContainer(CellFlexDirection.Row, "clearButton")
clearButtonContainer.addElement(new SingleCell(new IconCell(COLOR_GREY, "bin")));
topRowContainer.addElement(clearButtonContainer)

screenContainer.addElement(new SingleCell(new RectCell("white", "white"))) // Padding

let gridTabsRow = new CellFlexContainer(CellFlexDirection.Row, "gridTabsRow");
gridTabsRow.addElement(new SingleCell(new IconCell("green", "paintCanvas"), "mainGridTab"));
gridTabsRow.addElement(new SingleCell(new RectCell("white", "white")));
gridTabsRow.addElement(new SingleCell(new IconCell(COLOR_GREY, "mouseMove"), "mouseMoveTab"));
screenContainer.addElement(gridTabsRow);

let contentContainer = new CellFlexContainer(CellFlexDirection.Row);
screenContainer.addElement(contentContainer);


const MAIN_GRID_HEIGHT = 39;
const MAIN_GRID_WIDTH = 35;
export let paintGrid = new ArrayGrid(MAIN_GRID_WIDTH, MAIN_GRID_HEIGHT, (gX: number, gY: number) =>
    new RectCell(COLOR_GREY, "white")
);
let mouseMoveGrid = MouseMoveGrid.getInstance();
// TODO: fix me
// exporting just so that icons can contiue working for now
// initialised later once the update is run
//export let mainAreaBoundary: CellRectBoundary = new CellRectBoundary(0, 0, 0, 0)
let mainContainer = new SubgridContainer(
    "main",
    new Subgrid(paintGrid, new CellRectBoundary(0, 0, paintGrid.width, paintGrid.height))
);

contentContainer.addElement(mainContainer);
contentContainer.addElement(new SingleCell(new RectCell("white", "white"))) // Padding

//let rulePanelGrid = new CellArea(0, 0, 0, 0);
let rulePanel = new CellFlexContainer(CellFlexDirection.Column, "rulePanel");

//let debugGrid = new CellArea(0, 0, 0, 0);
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
rulePanel.addElement(debugContainer);
rulePanel.addElement(new SingleCell(new RectCell("white", "white"))) // Padding

let ruleContainer = new CellFlexContainer(CellFlexDirection.Column, 'rules');
for (let i: number = 0; i < 5; i++)
{
    let ruleRow = new CellFlexContainer(CellFlexDirection.Row, 'ruleContainer' + i);
    ruleRow.addElement(new CellRuleCanvas(7, 7, "ruleCanvasBefore" + i));
    ruleRow.addElement(new SingleCell(new IconCell(COLOR_GREY, "rightArrow")));
    ruleRow.addElement(new CellRuleCanvas(7, 7, 'ruleCanvasAfter' + i));
    ruleContainer.addElement(ruleRow);
    ruleContainer.addElement(new SingleCell(new RectCell("white", "white")));
}
rulePanel.addElement(ruleContainer);


/*
ruleGrid.buildEach(function(gX, gY) {
    let horizontalColour = COLOR_GREY;
    let midColour = 'blue';
    if (gY % 4 === 0) {
        horizontalColour = "red";
        midColour = "red";
    }
    let cellColour = horizontalColour;
    if (gX === 3) {
        cellColour = midColour;
    }
    ruleGrid.update(new RectCell(cellColour));
});
*/
contentContainer.addElement(rulePanel);

export class ScreenGrid extends ArrayGrid
{
    public backupGrid: Cell[][];

    inactiveGridLayouts: {[index: string]: LayoutBinding} = {};
    activeGridLayouts: {[index: string]: LayoutBinding} = {}; 

    constructor(public width: number,
                public height: number)
    {
        super(width, height, (gX, gY) => new RectCell("white", "white"))
        screenContainer.updateGrid(this.inactiveGrid, {}, this.activeGrid, 0, 0, this.activeGridLayouts)
        screenContainer.updateGrid(this.activeGrid, this.activeGridLayouts, this.inactiveGrid, 0, 0, this.inactiveGridLayouts)
        this.backupGrid = createGrid(width, height, (gX, gY) => new RectCell("white", "white"))
    }

    matches(ruleSubgrids: Subgrid[]): MatchResult[] {
        // Currently only allow rules to apply to the main area
        // because the co
        let mainLayout = this.activeGridLayouts["main"]
        let mainAreaBoundary = mainLayout ? mainLayout.bindingBoundary: undefined;
        return this.findMatches(ruleSubgrids, mainAreaBoundary);
    }

    copyActiveToInactive(): void {
        // TODO: update the screenGrid using the containers
        let screenSubgrid = screenContainer.updateGrid(
            this.activeGrid, this.activeGridLayouts, 
            this.inactiveGrid, 0, 0, this.inactiveGridLayouts)
        let bottomLeft = screenSubgrid.bottomLeft();
        let topRight = screenSubgrid.topRight();
        for (let cellX = 0; cellX < GRID_WIDTH; cellX++)
        {
            let cellY = 0;
            if (cellX < topRight.gX)
            {
                cellY = bottomLeft.gY;
            }
            while (cellY < GRID_HEIGHT)
            {
                let cell = this.cellAt(cellX, cellY);
                if (cell instanceof RectCell)
                {
                    cell.borderColour = "white"
                    cell.fillColour = "white"
                }
                else
                {
                    this.update(cellX, cellY, new RectCell("white", "white"));
                }
                cellY += 1;
            }
        }
    }

    applyRules(ruleSubgrids: GridModifer[]): void {
        for (let x = 0; x < this.width; x++)
        {
            for (let y = 0; y < this.height; y++)
            {
                this.backupGrid[x][y] = this.inactiveGrid[x][y].clone();
            }
        }
        // Clear the cells outside the bounds of the layed out components
        // on the screen (dirty data can remain after resizing)
        super.applyRules(ruleSubgrids)
    }

    public cancelStep(): void {
        let temp = this.backupGrid;
        this.backupGrid = this.inactiveGrid;
        this.activeGrid = temp;
        super.cancelStep();
    }

    step(): void {
        let temp = this.inactiveGridLayouts;
        this.inactiveGridLayouts = this.activeGridLayouts;
        this.activeGridLayouts = temp;
        super.step();       
    }
}