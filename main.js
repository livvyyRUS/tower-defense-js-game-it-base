import { gameLoop } from "./src/gameLoop.js";
import { Enemy } from "./src/enemies/enemy.js";
import { enemies } from "./src/enemies/enemies.js";
import { enemy_img } from "./src/images.js";
import { generateRandomPath } from "./src/enemies/paths.js";

for (let i = 0; i <= 10; i++) {
    enemies.push(new Enemy(10, 0.5, generateRandomPath(), enemy_img))
}


gameLoop()