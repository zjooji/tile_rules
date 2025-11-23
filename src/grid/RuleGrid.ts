import { FuncCell } from "../cell/FuncCell";
import { COLOR_GREY, GridCoordinate, GU } from "../constants";
import { MouseDownOwner } from "../MouseDownOwner";
import { ArrayGrid } from "./ArrayGrid";
import { RuleElement } from "../layout/RuleElement";
import { CellRuleCanvas } from "../layout/CellRuleCanvas";
import { colourNameToHex, createOrGetIconCanvas, hexToRGBA, IMAGE_SAVE_ATTRIBUTE } from "./utils";
import { addGrid, getSubgridById } from "./GridListGrid";
import { LayoutBinding } from "../layout/LayoutBinding";
import { CellFlexElement } from "../layout/CellFlexTypes";
import { GridModifer } from "../engine/GridModifier";
import { createGrid, InteractionOptions } from "../common";
import { addRuleGrid } from "./RuleListGrid";
import { CellRectBoundary } from "../CellRectBoundary";
import { editorGrid } from "../tile_rules";

export function addRule()
{
    console.debug("addRule")
    // TODO: this hard coded 25 should be more flexible if the user
    //       tries to expand the size we should automatically
    //       update the size of the underlying ArrayGrid
    let shownGridId = editorGrid.selectedSubgrid().grid.id
    let ruleGrid = new RuleGrid(25 as GU, 25 as GU, shownGridId, shownGridId);
    addGrid(ruleGrid);
    addRuleGrid(ruleGrid);
}

//addRule();
//addRule();

let lastGeneratedId = 0;
function generateRuleGridId(): string
{
    let canvasElement: HTMLCanvasElement = createOrGetIconCanvas(16, 16);
    let ctxt = canvasElement.getContext('2d');
    let imageData = ctxt.getImageData(0, 0 , 16, 16);
    let data = imageData.data
    let colourOptions = ['black', 'red', 'blue', 'green', 'yellow', "pink"]
    let colourCodes = Array<[r: number, g: number, b: number, a: number]>(colourOptions.length);
    for (let i = 0; i < colourOptions.length; i++)
    {
        colourCodes[i] = hexToRGBA(colourNameToHex(colourOptions[i]))
    }
    lastGeneratedId += 1;
    let imageId = "ruleGrid" + lastGeneratedId;
    let existingSubgrid = getSubgridById(imageId)
    while (existingSubgrid)
    {
        lastGeneratedId += 1;
        imageId = "ruleGrid" + lastGeneratedId
        existingSubgrid = getSubgridById(imageId);
    }
    if (lastGeneratedId > 1000)
    {
        throw "The dodgy id generation done by generateId has outgrown its usefulness, it will start repeating soon"
    }
    // Draw the little rule marker at the bottom of the icon
    let template = [["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","black","black","black","black","black","white"],["white","white","white","white","white","white","white","white","white","white","black","white","white","white","black","white"],["white","white","white","white","white","white","white","white","white","white","black","white","white","white","black","white"],["white","white","white","white","white","white","white","white","white","white","black","white","white","white","black","white"],["white","white","white","white","white","white","white","white","white","white","black","black","black","black","black","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","black","black","black","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","black","white","white","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"],["white","white","white","white","white","white","white","white","white","white","black","black","black","black","black","white"],["white","white","white","white","white","white","white","white","white","white","black","white","white","white","black","white"],["white","white","white","white","white","white","white","white","white","white","black","white","white","white","black","white"],["white","white","white","white","white","white","white","white","white","white","black","white","white","white","black","white"],["white","white","white","white","white","white","white","white","white","white","black","black","black","black","black","white"],["white","white","white","white","white","white","white","white","white","white","white","white","white","white","white","white"]]
    for (let x = 0; x < 16; x++) {
        for (let y = 0; y < 16; y++)
        {
            let colourRGBA = hexToRGBA(colourNameToHex(template[x][y]))
            let imageIndex = x * 4 + y * 16 * 4;
            imageData.data[imageIndex] = colourRGBA[0];
            imageData.data[imageIndex + 1] = colourRGBA[1];
            imageData.data[imageIndex + 2] = colourRGBA[2];
            imageData.data[imageIndex + 3] = colourRGBA[3];
        }
    }
    let currentId = lastGeneratedId;
    let xOffset = 1, yOffset = 1;
    for (let i = 0; i < 6; i++)
    {
        let chosenColour = colourCodes[currentId % 6];
        console.log("chosenColour: ", chosenColour)
        currentId = Math.floor(currentId / 6)
        let baseImageIndex = xOffset * 4 + yOffset * 16 * 4
        for (let j = 0; j < 3; j++)
        {
            let imageXIndex = baseImageIndex + j * 4;
            for (let k = 0; k < 3; k++)
            {
                let imageIndex = imageXIndex + k * 16 * 4;
                data[imageIndex] = chosenColour[0];
                data[imageIndex + 1] = chosenColour[1];
                data[imageIndex + 2] = chosenColour[2];
                data[imageIndex + 3] = chosenColour[3];
            }
        }
        xOffset = (xOffset + 5) % 16
        if (xOffset === 0)
        {
            xOffset = 1
            yOffset = (yOffset + 4) % 16
        }
    }
    ctxt.putImageData(imageData, 0, 0);
    let image = new Image(16, 16)
    image.setAttribute("src", canvasElement.toDataURL('image/png'))
    image.setAttribute("id", imageId)
    image.setAttribute(IMAGE_SAVE_ATTRIBUTE, 'true')
    document.querySelector('#icons').append(image)
    canvasElement.remove();
    return imageId;
}

export class RuleGrid extends ArrayGrid implements MouseDownOwner
{
    private ruleLayout: RuleElement;

    public backupGrid: FuncCell[][];
    backupGridLayouts: {[index: string]: LayoutBinding} = {};
    inactiveGridLayouts: {[index: string]: LayoutBinding} = {};
    activeGridLayouts: {[index: string]: LayoutBinding} = {};

    mouseDownCanvas: CellRuleCanvas|null = null;

    constructor(public gu_width: GU, public gu_height: GU, readGridId: string, writeGridId: string)
    {
        console.debug("RuleGrid created")
        let id = generateRuleGridId()
        super(id, gu_width, gu_height,
              (gX, gY) => FuncCell.forFilledCell("white", "white"));
        this.ruleLayout = new RuleElement()
        this.ruleLayout.addBeforeCanvas(new CellRuleCanvas(5 as GU, 5 as GU, FuncCell.forImageCell(COLOR_GREY, readGridId)));
        this.ruleLayout.addAfterCanvas(new CellRuleCanvas(5 as GU, 5 as GU, FuncCell.forImageCell(COLOR_GREY, writeGridId)));
        this.backupGrid = createGrid(gu_width, gu_height, (gX, gY) => FuncCell.forFilledCell("white", "white"));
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
        // HACK
        // Support for applyRules to work on grid rules.
        // By applying the rules to the activeGrid before
        // the flex updates, the flex layout pick up these
        // changes when it's relaying out any grid size
        // changes or whatever
        let tempGrid = this.inactiveGrid;
        this.inactiveGrid = this.activeGrid;
        super.applyRules(gridModifiers);
        this.inactiveGrid = tempGrid;
        this.applyFlexUpdatesToInactive();
    }

    public copyActiveToInactive(): void {
        // We override this to do nothing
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

    getRuleElement(): RuleElement {
        return this.ruleLayout;
    }

    readsFrom(gridId: string): boolean
    {
        let readsFromGrid = false;
        this.ruleLayout.forEachBeforeCanvas((canvas: CellRuleCanvas) => {
            if (canvas.gridId(this, this.activeGridLayouts[canvas.name]) === gridId)
            {
                readsFromGrid = true;
                return false;
            }
        })
        return readsFromGrid;
    }

    writesTo(gridId: string): boolean
    {
        let writesToGrid = false;
        this.ruleLayout.forEachAfterCanvas((canvas: CellRuleCanvas) => {
            if (canvas.gridId(this, this.activeGridLayouts[canvas.name]) === gridId)
            {
                writesToGrid = true;
                return false;
            }
        })
        return writesToGrid;
    }

    gridDataDimensions(): CellRectBoundary
    {
        let usedWidth = 0;
        for (let x = 0; x < this.gu_width; x++)
        {
            usedWidth = x;
            if (this.cellAt(x as GU, 0 as GU).getImageId() === 'outOfBounds')
            {
                break
            }
        }
        let usedHeight = 0;
        for (let y = 0; y < this.gu_height; y++)
        {
            usedHeight = y;
            if (this.cellAt(0 as GU, y as GU).getImageId() === 'outOfBounds')
            {
                break
            }
        }
        return new CellRectBoundary(0 as GU, 0 as GU, usedWidth as GU, usedHeight as GU);
    }

    getValidInteractions(gu_x: GU, gu_y: GU): InteractionOptions {
        let validInteractions = InteractionOptions.None;
        let gridCoordinate = {gX: gu_x, gY: gu_y};
        this.ruleLayout.forElementsDepthFirst((element: CellFlexElement) => {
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

    applyFlexUpdatesToInactive(): void {
        let ruleSubgrid = this.ruleLayout.updateGrid(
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
                gu_y = bottomLeft.gY as GU;
            }
            while (gu_y < gridDimensions.gu_cellsHigh)
            {
                this.inactiveGrid[gu_x][gu_y] = FuncCell.forImageCell(COLOR_GREY, "outOfBounds");
                gu_y++;
            }
        }
    }

    onMouseDown(gX: GU, gY: GU): MouseDownOwner|null {
        let gridCoordinate = {gX: gX, gY: gY};
        this.ruleLayout.forElementsDepthFirst((element: CellFlexElement) => {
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