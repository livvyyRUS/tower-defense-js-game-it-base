import { startButton } from "../button.js";
import { canvas } from "../modules.js";
import { STATE } from "../config.js";
import { towers } from "../towers/towers.js";

export function onMouseMove(event) {
    let isHovered = false

    if (STATE === "game") {
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        let found = false;

        for (const tower of towers) {
            if (
                x > tower.x - tower.width / 2 &&
                x < tower.x + tower.width / 2 &&
                y > tower.y - tower.height / 2 &&
                y < tower.y + tower.height / 2
            ) {
                found = true;
                break
            }
        }

        isHovered = found

    } else if (STATE === "menu") {
        canvas.style.cursor = "default"
        startButton.onMouseMove(event);

        isHovered = startButton.mouse
    }

    canvas.style.cursor = isHovered ? 'pointer' : 'default';
}
