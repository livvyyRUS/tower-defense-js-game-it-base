import { canvas } from "../modules.js";
import { onMouseDown } from "./onMouseDown.js";
import { onMouseMove } from "./onMouseMove.js";

export function initializeEvents() {
    canvas.addEventListener("mousedown", onMouseDown)
    canvas.addEventListener("mousemove", onMouseMove)
}