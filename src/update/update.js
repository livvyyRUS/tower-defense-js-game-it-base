import { updateEnemies } from "./updateEnemies.js";
import { generateEnemies } from "./generateEnemies.js";
import { updateTowers } from "./updateTowers.js";
import { updateBullets } from "./updateBullets.js";


export function update() {
    generateEnemies()
    updateEnemies()
    updateTowers()
    updateBullets()
}