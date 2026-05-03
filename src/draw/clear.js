import {canvas, ctx} from "../modules.js"
import {GAME_HEIGHT, GAME_WIDTH} from "../config.js"

export function clear() {
    ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT)
}