import { ctx } from "../modules.js";
import { enemies } from "../enemies/enemies.js";
import { Enemy } from "../enemies/enemy.js";
import { Player } from "../player.js";
import { GAME_WIDTH, GAME_HEIGHT } from "../config.js";
import { Level } from "../level.js";

export function drawInterface() {
    ctx.font = '60px serif';
    ctx.fillStyle = 'yellow';

    ctx.fillText(`${Player.hp} ❤️`, GAME_WIDTH - GAME_WIDTH / 17, GAME_HEIGHT - GAME_HEIGHT / 40);
    ctx.fillText(`${Player.money} $`, GAME_WIDTH / 17, GAME_HEIGHT - GAME_HEIGHT / 40);
    ctx.fillText(`Level: ${Level.level}`, GAME_WIDTH / 8, GAME_HEIGHT / 20)
    ctx.fillText(
        `Осталось врагов: ${Level.easyEnemies + Level.mediumEnemies + Level.hardEnemies + enemies.length}`, 
        GAME_WIDTH - GAME_WIDTH / 4, 
        GAME_HEIGHT / 20
    )
}
