import { startButton } from "../button.js";
import { STATE } from "../config.js";
import { canvas } from "../modules.js";
import { towers } from "../towers/towers.js";

export function onMouseDown(event) {
    if (STATE == "game") {
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        console.log(`Clicked at: ${x}, ${y}`);

        towers.forEach((tower, index) => {
            // console.log(x, tower.x - tower.width / 2, tower.x + tower.width / 2, "\n", y, tower.y - tower.height / 2, tower.y + tower.height / 2)
            if (
                (x > tower.x - tower.width / 2) && 
                (x < tower.x + tower.width / 2) &&
                (y > tower.y - tower.height / 2) && 
                (y < tower.y + tower.height / 2)
            )  {
                tower.upgrade()
            }
        })
    } else if (STATE == "menu") {
        console.log("test")
        startButton.onMouseDown(event)
    }
}