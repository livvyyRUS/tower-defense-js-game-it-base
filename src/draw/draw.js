import {clear} from "./clear.js"
import { drawBackground } from "./drawBackground.js"
import { drawBullets } from "./drawBullets.js"
import { drawEnemies } from "./drawEnemies.js"
import { drawInterface } from "./drawInterface.js"
import { drawTowers } from "./drawTowers.js"

export function draw() {
    clear()

    drawBackground()
    drawEnemies()
    drawTowers()
    drawBullets()
    drawInterface()
}