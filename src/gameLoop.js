import { draw } from "./draw/draw.js";
import { update } from "./update/update.js";
import { Player } from "./player.js";
import { setSTATE, STATE } from "./config.js";

export function gameLoop() {
    update();

    draw();

    if (Player.hp <= 0) {
        setSTATE("menu")
    }
    requestAnimationFrame(gameLoop);
}
