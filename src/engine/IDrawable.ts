
export interface IDrawable {
    draw(ctxt: CanvasRenderingContext2D, cellX: number, cellY: number): {width: number, height: number};
}