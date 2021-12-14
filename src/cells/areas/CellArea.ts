import { INamedLayout } from "../../common";

export abstract class CellArea implements INamedLayout
{
    private static auto_id: number = 0;
    public name: string;

    constructor(name: string = undefined)
    {
        if (name === undefined)
        {
            this.name = `auto${CellArea.auto_id}`;
            CellArea.auto_id += 1;
        }
        else
        {
            this.name = name;
        }
    }
}

