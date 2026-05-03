import { canvas } from "../modules.js";
import { onMouseDown } from "./onMouseDown.js";

export function initializeEvents() {
    canvas.addEventListener("mousedown", onMouseDown)
}