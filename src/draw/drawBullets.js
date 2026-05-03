import { ctx } from "../modules.js";
import { bullets } from "../bullets/bullets.js";

export function drawBullets() {
  bullets.forEach((bullet, index) => {
    bullet.draw()
  });
}
