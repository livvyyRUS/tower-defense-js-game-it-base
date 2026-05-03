import { gameLoop } from "./src/gameLoop.js";
import { towers } from "./src/towers/towers.js";
import { initializeEvents } from "./src/events/init.js";

initializeEvents()
console.log(towers)

gameLoop()