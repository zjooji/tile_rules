import { CellRectBoundary } from "../CellRectBoundary";
import { COLOR_GREY, GU } from "../constants";
import { CellFlexContainer } from "./CellFlexContainer";
import { CellFlexDirection, CellFlexElement } from "./CellFlexTypes";
import { CellRuleCanvas, DEFAULT_CANVAS_HEIGHT, DEFAULT_CANVAS_WIDTH } from "./CellRuleCanvas";
import { FuncCell } from "../cell/FuncCell";
import { LayoutBinding } from "./LayoutBinding";
import { register } from "./layout_registry";
import { newCellLayoutFromJson } from "./serialization";
import { SingleCell } from "./SingleCell";

export const RULE_ELEMENT_PREFIX = "ruleElement"

export class RuleElement implements CellFlexElement
{

    private flexContainer: CellFlexContainer;
    private beforeGrids: CellRuleCanvas[] = [];
    private afterGrids: CellRuleCanvas[] = [];
    private addHandlerCallbacks: {[index: string]: (arg0: CellRuleCanvas) => void} = {};
    private closeHandlerCallbacks: {[index: string]: (arg0: CellRuleCanvas) => void} = {};

    private static nextId = 0;
    public name: string;
    constructor()
    {
        this.name = `${RULE_ELEMENT_PREFIX}#${RuleElement.nextId}`;
        RuleElement.nextId += 1;
        this.flexContainer = new CellFlexContainer(CellFlexDirection.Column, this.name);
        register(this)
    }
    protected elements: CellFlexElement[];
    public defaultCell: FuncCell;

    public forEachBeforeCanvas(iter: (canvas: CellRuleCanvas) => void|boolean)
    {
        for (let i = 0; i < this.beforeGrids.length; i++)
        {
            let result = iter(this.beforeGrids[i]);
            if (result === false)
            {
                return;
            }
        }
    }

    public forEachAfterCanvas(iter: (canvas: CellRuleCanvas) => void|boolean)
    {
        for (let i = 0; i < this.afterGrids.length; i++)
        {
            let result = iter(this.afterGrids[i]);
            if (result === false)
            {
                return;
            }
        }
    }

    onCellRuleCanvasAdd(cellRuleCanvas: CellRuleCanvas)
    {
        let beforeIndex = this.beforeGrids.indexOf(cellRuleCanvas);
        let newCellRule = new CellRuleCanvas(DEFAULT_CANVAS_WIDTH, DEFAULT_CANVAS_HEIGHT);
        if (beforeIndex >= 0)
        {
            // Insert a new grid after that one
            this.beforeGrids.splice(beforeIndex + 1, 0, newCellRule)
            this._registerEventHandlers(newCellRule);
            this.refreshFlexContainerElements()
            return;
        }
        let afterIndex = this.afterGrids.indexOf(cellRuleCanvas)
        if (afterIndex >= 0)
        {
            this.afterGrids.splice(afterIndex + 1, 0, newCellRule)
            this._registerEventHandlers(newCellRule);
            this.refreshFlexContainerElements()
            return;
        }
        console.error("onCellRuleCanvasAdd called but no matching canvas found")
    }

    onCellRuleCanvasClose(canvas: CellRuleCanvas)
    {
        console.log(`RuleLayout.onCellRuleCanvasClose(CellRuleCanvas<${canvas.name}>)`)
        let beforeIndex = this.beforeGrids.indexOf(canvas)
        if (beforeIndex >= 0)
        {
            this.beforeGrids.splice(beforeIndex, 1);
        }
        let afterIndex = this.afterGrids.indexOf(canvas)
        if (afterIndex >= 0)
        {
            this.afterGrids.splice(afterIndex, 1);
        }
        if (beforeIndex < 0 && afterIndex < 0)
        {
            console.warn(`RuleLayout.onCellRuleCanvasRemove(CellRuleCanvas<${canvas.name}>) found no event handlers`);
        }
        this._unregisterEventHandlers(canvas);
        this.refreshFlexContainerElements();
        if (this.beforeGrids.length === 0 || this.afterGrids.length === 0)
        {
            // FIXME: keeping this in place and not removing it from its container
            //        causes a memory leak but I'm not sure how to deal with this
            //        properly yet so just ignoring it while we are still WIP
            console.log(`FIXME: Memory leaking for removed RuleLayout<${this.name}>`)
        }
    }

    private _unregisterEventHandlers(canvas: CellRuleCanvas)
    {
        let addHandler = this.addHandlerCallbacks[canvas.name];
        if (addHandler)
        {
            canvas.onAddEvent.removeEventListener(addHandler)
        }
        let closeHandler = this.closeHandlerCallbacks[canvas.name];
        if (closeHandler)
        {
            canvas.onCloseEvent.removeEventListener(closeHandler);
        }
    }

    private _registerEventHandlers(canvas: CellRuleCanvas)
    {
        let addHandler = (canvas: CellRuleCanvas) => {this.onCellRuleCanvasAdd(canvas);}
        this.addHandlerCallbacks[canvas.name] = addHandler;
        canvas.onAddEvent.addEventListener(addHandler);
        let closeHandler = (canvas: CellRuleCanvas) => (this.onCellRuleCanvasClose(canvas));
        this.closeHandlerCallbacks[canvas.name] = closeHandler;
        canvas.onCloseEvent.addEventListener(closeHandler);
    }

    addBeforeCanvas(canvas: CellRuleCanvas)
    {
        this._registerEventHandlers(canvas);
        this.beforeGrids.push(canvas);
        this.refreshFlexContainerElements()
    }

    addAfterCanvas(canvas: CellRuleCanvas)
    {
        this._registerEventHandlers(canvas);
        this.afterGrids.push(canvas);
        this.refreshFlexContainerElements()
    }

    private refreshFlexContainerElements()
    {
        let maximumLength = (this.beforeGrids.length > this.afterGrids.length ?
                             this.beforeGrids.length : this.afterGrids.length)
        this.flexContainer = new CellFlexContainer(CellFlexDirection.Column)

        if (! this.beforeGrids.length || ! this.afterGrids.length)
        {
            return;
        }
        // HACK: Add some padding if we have rule cavases = it means they look nicer and it avoid having to clean up
        //       padding when a rule is removed which is slightly tricky to do right in the current setup
        let gridGroups = new CellFlexContainer(CellFlexDirection.Row, `${this.name}_gridGroups`);
        let beforeGrids = new CellFlexContainer(CellFlexDirection.Column, `${this.name}_beforeGrids`);
        for (let i = 0; i < this.beforeGrids.length; i++)
        {
            beforeGrids.addElement(this.beforeGrids[i]);
        }
        gridGroups.addElement(beforeGrids)
        gridGroups.addElement(new SingleCell(FuncCell.forImageCell(COLOR_GREY, "rightArrow")));
        let afterGrids = new CellFlexContainer(CellFlexDirection.Column, `${this.name}_afterGrids`);
        for (let i = 0; i < this.afterGrids.length; i++)
        {
            afterGrids.addElement(this.afterGrids[i]);
        }
        gridGroups.addElement(afterGrids);
        this.flexContainer.addElement(gridGroups);
        this.flexContainer.addElement(new SingleCell(FuncCell.forFilledCell("white", "white")));
    }

    updateGrid(ro_priorGrid: FuncCell[][], ro_priorLayoutLookup: { [index: string]: LayoutBinding; },
               grid: FuncCell[][], gu_cellX: GU, gu_cellY: GU,
               out_LayoutLookup: { [index: string]: LayoutBinding; }): CellRectBoundary {
        return this.flexContainer.updateGrid(
            ro_priorGrid, ro_priorLayoutLookup,
            grid, gu_cellX, gu_cellY, out_LayoutLookup
        );
    }

    public forElementsDepthFirst(iteratorCallback: (element: CellFlexElement) => undefined|boolean): undefined|boolean {
        let callbackReturn = this.flexContainer.forElementsDepthFirst((element: CellFlexElement) => {
            if (element !== this.flexContainer)
            {
                return iteratorCallback(element);
            }
            return true;
        });
        if (callbackReturn === false)
        {
            return false;
        }
        return iteratorCallback(this);
    }

    public toJson(): { name: string; className: string; state: any; } {
        let beforeGridsJson = Array<any>(this.beforeGrids.length);
        for (let i in this.beforeGrids)
        {
            beforeGridsJson[i] = this.beforeGrids[i].toJson()
        }
        let afterGridsJson = Array<any>(this.afterGrids.length);
        for (let i in this.afterGrids)
        {
            afterGridsJson[i] = this.afterGrids[i].toJson()
        }
        return {
            name: this.name,
            className: "RuleElement",
            state: {
                flexContainer: this.flexContainer.toJson(),
                beforeGrids: beforeGridsJson,
                afterGrids: afterGridsJson
            }
        }
    }

    public static createFromJson(version: number, name: string, jsonData: any): RuleElement
    {
        let ruleElement = new RuleElement()
        ruleElement.flexContainer = newCellLayoutFromJson(version, jsonData.flexContainer) as CellFlexContainer
        for (let beforeGrid of jsonData.beforeGrids)
        {
            let beforeCanvas = newCellLayoutFromJson(version, beforeGrid) as CellRuleCanvas;
            ruleElement.addBeforeCanvas(beforeCanvas)
        }
        for (let afterGrid of jsonData.afterGrids)
        {
            let afterCanvas = newCellLayoutFromJson(version, afterGrid) as CellRuleCanvas;
            ruleElement.addAfterCanvas(afterCanvas)
        }
        return ruleElement;
    }

}