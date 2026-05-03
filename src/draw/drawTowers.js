import { ctx } from "../modules.js";
import { towers } from "../towers/towers.js";

export function drawTowers() {
  towers.forEach((tower, index) => {
    tower.draw()
  });
}
