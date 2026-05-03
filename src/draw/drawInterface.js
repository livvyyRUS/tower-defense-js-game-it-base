import { ctx } from "../modules.js";
import { enemies } from "../enemies/enemies.js";
import { Enemy } from "../enemies/enemy.js";
import { Player } from "../player.js";
import { GAME_WIDTH, GAME_HEIGHT } from "../config.js";

export function drawInterface() {
    ctx.font = '60px serif';
    ctx.fillStyle = '#FFFFE0';

    ctx.fillText(`${Player.hp} ❤️`, GAME_WIDTH - GAME_WIDTH / 9, GAME_HEIGHT - GAME_HEIGHT / 50);
    ctx.fillText(`${Player.money} $`, 20, GAME_HEIGHT - GAME_HEIGHT / 50);
}
