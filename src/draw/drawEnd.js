import { ctx } from "../modules.js";
import { clear } from "./clear.js";

export function drawEnd() {
    clear()
    ctx.fillText("ИГРА ОКОНЧЕНА", 500, 500)
}
