import { IToJson } from "../utils/IToJson";
import { INamedLayout } from "./INamedLayout";
import { register } from "./layout_registry";

export abstract class CellLayout implements INamedLayout, IToJson
{
    // TODO: make sure that this is written out to the save somewhere so old layout
    //       dont clash with new layouts after load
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
        register(this)
    }

    abstract toJson(): { name: string; className: string; state: any; };

}
