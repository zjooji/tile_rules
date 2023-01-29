import { CellFlexContainer } from "./CellFlexContainer"
import { CellFlexElement } from "./CellFlexTypes"
import { CellRuleCanvas } from "./CellRuleCanvas"
import { RuleElement } from "./RuleElement"
import { SingleCell } from "./SingleCell"
import { SubgridContainer } from "./SubgridContainer"

// TODO: Handle the case where there are elements containing an element that contains themselves
//       as they currently create a infinite loop but it should only happen if someone is purposely
//       trying to break stuff or we are seriously bugged
export function newCellLayoutFromJson(version: number, jsonLayout: any)
{
    let cellClass: {createFromJson: (version: number, name: string, jsonData: any) => CellFlexElement}
    if (jsonLayout.className == 'CellFlexContainer')
    {
        cellClass = CellFlexContainer
    }
    else if (jsonLayout.className === 'SingleCell')
    {
        cellClass = SingleCell
    }
    else if (jsonLayout.className === 'SubgridContainer')
    {
        cellClass = SubgridContainer
    }
    else if (jsonLayout.className === 'CellRuleCanvas')
    {
        cellClass = CellRuleCanvas
    }
    else if (jsonLayout.className === 'RuleElement')
    {
        cellClass = RuleElement
    }
    else
    {
        console.warn("Unrecognised CellLayout cellClass " + jsonLayout.className)
    }
    return cellClass.createFromJson(version, jsonLayout.name, jsonLayout.state);
}