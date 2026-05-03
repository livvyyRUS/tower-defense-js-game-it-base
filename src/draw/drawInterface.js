import { ctx } from "../modules.js";
import { enemies } from "../enemies/enemies.js";
import { Enemy } from "../enemies/enemy.js";
import { Player } from "../player.js";
import { GAME_WIDTH, GAME_HEIGHT } from "../config.js";

export function drawInterface() {
    ctx.font = '60px serif';
    ctx.fillStyle = '#FFFFE0';

    ctx.fillText(`${Player.hp}❤️`, GAME_WIDTH - GAME_WIDTH / 10, GAME_HEIGHT / 20);
}
