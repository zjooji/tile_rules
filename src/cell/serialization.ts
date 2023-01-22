import { Cell } from "./Cell";
import { IconCell } from "./IconCell";
import { RectCell } from "./RectCell";


export function cellToJson(cell: Cell): any
{
    return {
        'className': cell.constructor.name,
        'state': cell.toJson()
    };
}

export function newCellFromJson(version: number, jsonCell: any): Cell
{
    let cellClass: {fromJson: (version: number, data: any) => Cell};
    if (jsonCell.class_name == 'RectCell')
    {
        cellClass = RectCell;
    }
    else if (jsonCell.class_name == 'IconCell')
    {
        cellClass = IconCell;
    }
    else
    {
        throw `CellSerializer.deserialize encountered unknown cell class ${jsonCell.class_name} in ${jsonCell}`;
    }
    return cellClass.fromJson(version, jsonCell.state)
}