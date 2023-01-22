import { IToJson } from "../utils/IToJson";
import { INamedLayout } from "./INamedLayout";

export abstract class CellLayout implements INamedLayout, IToJson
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

    abstract toJson(): { name: string; className: string; state: any; };

}
