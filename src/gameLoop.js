import {draw} from './draw/draw.js';
import { update } from './update/update.js';

export function gameLoop() {
    update()

    draw()

    requestAnimationFrame(gameLoop)
}