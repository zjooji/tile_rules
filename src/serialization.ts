import { Subgrid } from "./grid/Subgrid";
import { eachKnownSubgrid, getSubgridById } from "./grid/EditorGrid";

const DEFAULT_SERIALIZATION_VERSION = 1
const LOCAL_STATE_STORAGE_KEY = "actisketch.currentState";

export function currentStateJson(): any
{
    let grids: {[gridId: string]: any} = {}
    let currentState = {
        version: DEFAULT_SERIALIZATION_VERSION,
        grids: grids
    }
    eachKnownSubgrid((subgrid: Subgrid) => {
        if (grids[subgrid.grid.id] === undefined)
        {
            grids[subgrid.grid.id] = subgrid.grid.toJson();
        }
    });
    return currentState;
}

export function currentStateSerialized(): string
{
    return JSON.stringify(currentStateJson())
}

export function saveStateToStorage()
{
    let currentState = currentStateSerialized()
    localStorage.setItem(LOCAL_STATE_STORAGE_KEY, currentState)
    console.debug("Saved data state to storage", currentState)
}


export function deserializeState(stateData: string): any {
    return JSON.parse(stateData)
}

export function loadStateFromStorage()
{
    let storedState = deserializeState(localStorage.getItem(LOCAL_STATE_STORAGE_KEY))
    for (let gridId in storedState.grids)
    {
        let gridJson = storedState.grids[gridId]
        if (gridJson !== null)
        {
            let subgrid = getSubgridById(gridId)
            if (subgrid === undefined)
            {
                console.warn("Unable to call loadStateFromJson because getSubgridById failed to find it", gridId)
            }
            else
            {
                subgrid.grid.loadStateFromJson(storedState.version, gridJson.state)
            }
        }
        else
        {
            console.debug("Skipping loading gridId because no data was stored", gridId)
        }
    }

}
