import { resetTowers, towers } from "./towers/towers.js";
import { setSTATE, STATE } from "./config.js";
import { Player } from "./player.js";
import { Level, resetLevel } from "./level.js";
import { resetEnemies } from "./enemies/enemies.js";
import { bullets } from "./bullets/bullets.js";

export function startGame() {
    resetTowers()
    resetLevel()
    resetEnemies()
    bullets.length = 0
    Player.score = 0
    Player.hp = 10
    Player.money = 100
    setSTATE("game")
}