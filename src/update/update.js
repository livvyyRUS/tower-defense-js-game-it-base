import { updateEnemies } from "./updateEnemies.js";
import { generateEnemies } from "./generateEnemies.js";

export function update() {
    generateEnemies()
    updateEnemies()
}