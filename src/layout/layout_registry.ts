import { CellFlexElement } from "./CellFlexTypes"
import { INamedLayout } from "./INamedLayout";

let layoutRegistry: {[index: string]: INamedLayout} = {};

export function register(layout: INamedLayout)
{
    layoutRegistry[layout.name] = layout;
}

export function clearLayoutRegistry()
{
    layoutRegistry = {};
}

export function getLayout(name: string): INamedLayout|undefined
{
    return layoutRegistry[name]
}

export function logRegistry() {
    console.log(layoutRegistry)
}