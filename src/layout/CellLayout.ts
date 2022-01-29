import { INamedLayout } from "../common";

export abstract class CellLayout implements INamedLayout
{
    private static auto_id: number = 0;
    public name: string;

    constructor(name: string = undefined)
    {
        if (name === undefined)
        {
            this.name = `auto${CellLayout.auto_id}`;
            CellLayout.auto_id += 1;
        }
        else
        {
            this.name = name;
        }
    }
}

