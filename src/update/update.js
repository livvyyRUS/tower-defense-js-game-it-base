import { updateEnemies } from "./updateEnemies.js";
import { generateEnemies } from "./generateEnemies.js";
import { updateTowers } from "./updateTowers.js";
import { updateBullets } from "./updateBullets.js";
import { STATE } from "../config.js";


export function update() {
    if (STATE == "game") {
        generateEnemies()
        updateEnemies()
        updateTowers()
        updateBullets()
    }
}