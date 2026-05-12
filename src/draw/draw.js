import {clear} from "./clear.js"
import { drawBackground } from "./drawBackground.js"
import { drawBullets } from "./drawBullets.js"
import { drawEnemies } from "./drawEnemies.js"
import { drawInterface } from "./drawInterface.js"
import { drawTowers } from "./drawTowers.js"
import { STATE } from "../config.js"
import { drawMenu } from "./drawMenu.js"

export function draw() {
    clear()
    if (STATE == "menu") {
        drawMenu()
    } else if (STATE == "game") {
        drawBackground()
        drawEnemies()
        drawTowers()
        drawBullets()
        drawInterface()
    }
}