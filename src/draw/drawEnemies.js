import { ctx } from "../modules.js";
import { enemies } from "../enemies/enemies.js";
import { Enemy } from "../enemies/enemy.js";

export function drawEnemies() {
  enemies.forEach((enemy, index) => {
    ctx.drawImage(
      enemy.image,
      enemy.x - enemy.image.width / 2,
      enemy.y - enemy.image.height / 2,
    );
  });
}
