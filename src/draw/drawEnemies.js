import { ctx } from "../modules.js";
import { enemies } from "../enemies/enemies.js";
import { Enemy } from "../enemies/enemy.js";

export function drawEnemies() {
  enemies.forEach((enemy, index) => {
    enemy.draw()
  });
}
