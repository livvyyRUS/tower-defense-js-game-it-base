import { draw } from "./draw/draw.js";
import { update } from "./update/update.js";
import { Player } from "./player.js";
import { drawEnd } from "./draw/drawEnd.js";

export function gameLoop() {
    update();

    draw();

    if (Player.hp <= 0) {
        drawEnd();
    } else {
        requestAnimationFrame(gameLoop);
    }
}
