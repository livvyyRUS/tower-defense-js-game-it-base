console.log("1. Main загружен");

import { gameLoop } from "./src/gameLoop.js";
import { initializeEvents } from "./src/events/init.js";

console.log("2. Импорты прошли успешно");

try {
    initializeEvents();
    console.log("3. initializeEvents отработал");
} catch (e) {
    console.error("Ошибка при инициализации событий:", e);
}

gameLoop();
