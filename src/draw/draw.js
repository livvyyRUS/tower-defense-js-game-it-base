import {clear} from "./clear.js"
import { drawBackground } from "./drawBackground.js"
import { drawEnemies } from "./drawEnemies.js"
import { drawInterface } from "./drawInterface.js"

export function draw() {
    clear()

    drawBackground()
    drawEnemies()
    drawInterface()
}