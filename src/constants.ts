// Short for pixels, so I can clearly separate use
// of pixels vs grid units
export type PX = number & {__brand: "PX"}

// Short for GridUnit so I don't accidentally
// Mess up and mix grid units with pixel units
export type GU = number & {__brand: "GU"}

export const GRID_WIDTH: GU = 90 as GU;
export const GRID_HEIGHT: GU = 200 as GU;
export const MAIN_GRID_HEIGHT: GU = 36 as GU;
export const MAIN_GRID_WIDTH: GU = 34 as GU;
export const DEFAULT_SERIALIZATION_VERSION = 2;
export const LOCAL_STATE_STORAGE_KEY = "actisketch.currentState";

// Standard small icons are 16 * 16
// we need room for border either side and a space
// Note: If you make these larger, the background will start to show behind image cells.
export const px_cellWidth: PX = 18 as PX;
export const px_cellHeight: PX = 18 as PX;

export const COLOR_GREY = "#CCCCCC";

export interface GridCoordinate {
    gX: GU,
    gY: GU
}