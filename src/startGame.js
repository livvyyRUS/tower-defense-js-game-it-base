import { resetTowers, towers } from "./towers/towers.js";
import { setSTATE, STATE } from "./config.js";
import { Player } from "./player.js";
import { Level, resetLevel } from "./level.js";
import { resetEnemies } from "./enemies/enemies.js";

export function startGame() {
    resetTowers()
    resetLevel()
    resetEnemies()
    Player.score = 0
    Player.hp = 10
    Player.money = 100
    setSTATE("game")
}