import { Subgrid } from "./grid/Subgrid";
import { addGrid, eachKnownSubgrid, getSubgridById } from "./grid/grid_provider";
import { IMAGE_SAVE_ATTRIBUTE } from "./grid/utils";
import { ArrayGrid } from "./grid/ArrayGrid";
import { COLOR_GREY, GU } from "./common";
import { RectCell } from "./cell/RectCell";

const DEFAULT_SERIALIZATION_VERSION = 1
const LOCAL_STATE_STORAGE_KEY = "actisketch.currentState";

export function currentStateJson(): any
{
    let grids: {[gridId: string]: any} = {}
    let imageIcons: {[index: string]: string} = {}
    let currentState = {
        version: DEFAULT_SERIALIZATION_VERSION,
        grids: grids,
        imageIcons: imageIcons
    }
    eachKnownSubgrid((subgrid: Subgrid) => {
        if (grids[subgrid.grid.id] === undefined)
        {
            grids[subgrid.grid.id] = subgrid.grid.toJson();
        }
    });

    let imageIconsToSave = document.querySelectorAll(`img[${IMAGE_SAVE_ATTRIBUTE}=true]`)
    imageIconsToSave.forEach((img) => {
        console.debug("Saving image:", img)
        if (! img.id)
        {
            console.warn("Image not saved due to missing id", img);
        }
        currentState.imageIcons[img.id] = img.getAttribute('src')
    })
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

    // Set up the icons first as grid setup relies on icon elements eisting
    // Any existing data-save icons should be removed as we are starting from
    // a specific known state
    document.querySelectorAll(`img[${IMAGE_SAVE_ATTRIBUTE}]`).forEach((img) => {
        img.remove();
    })

    let iconElement = document.querySelector('#icons')
    for (let imageId in storedState.imageIcons)
    {
        if (storedState.imageIcons.hasOwnProperty(imageId))
        {
            let image = new Image()
            if (document.querySelector('img#'+ imageId))
            {
                throw "Unexpectedly encountered the existing image" + imageId
            }
            image.setAttribute('id', imageId)
            image.setAttribute('src', storedState.imageIcons[imageId])
            image.setAttribute(IMAGE_SAVE_ATTRIBUTE, 'true')
            iconElement.append(image);
        }
    }

    // Make sure all the grids exist
    for (let gridId in storedState.grids)
    {
        let gridJson = storedState.grids[gridId]
        if (gridJson !== null)
        {
            let subgrid = getSubgridById(gridId)
            if (subgrid === undefined)
            {
                if (gridJson.className === 'ArrayGrid')
                {
                    let arrayGrid = new ArrayGrid(
                        gridJson.id, gridJson.state.gu_width, gridJson.state.gu_height,
                        (gu_x, gu_y) => new RectCell(COLOR_GREY, "white"))
                    addGrid(arrayGrid)
                }
                else
                {
                    console.error("Error creating grid", gridJson)
                    throw "Unexpected grid instance creation expected for " + gridJson.id;
                }
            }
        }
        else
        {
            console.debug("Skipping loading gridId because no data was stored", gridId)
        }
    }

    // Load the grids with the saved data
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
