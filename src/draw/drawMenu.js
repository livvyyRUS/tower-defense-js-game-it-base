import { startButton } from "../button.js";
import { ctx } from "../modules.js";
import { Player } from "../player.js";
import { GAME_HEIGHT, GAME_WIDTH } from "../config.js";

export function drawMenu() {
    ctx.font = 'bold 80px sans-serif';
    ctx.fillStyle = 'yellow';          // Цвет текста
    ctx.textAlign = "center"            // Центрируем по горизонтали
    ctx.textBaseline = "middle"         // Центрируем по вертикали

    ctx.fillText(`TOWER DEFENSE`, GAME_WIDTH / 2, GAME_HEIGHT / 3);

    ctx.fillStyle = 'white';          // Цвет текста

    ctx.fillText(`Ваш счёт: ${Player.score}`, GAME_WIDTH / 2, GAME_HEIGHT / 3 + 100)

    startButton.draw()
}