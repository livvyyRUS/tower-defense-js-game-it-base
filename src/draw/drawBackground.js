import {ctx} from "../modules.js"
import { background } from "../images.js"

export function drawBackground() {
    ctx.drawImage(background, 0, 0)
}