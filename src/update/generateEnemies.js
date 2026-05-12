import { background } from "../images.js"
import { enemies } from "../enemies/enemies.js"
import { Enemy } from "../enemies/enemy.js"
import { Level } from "../level.js"
import { generateRandomPath } from "../enemies/paths.js"
import { enemy_img } from "../images.js"

export function generateEnemies() {
    Level.count++
    if (Level.count >= Level.interval) {
        generateEnemy()
        Level.count = 0
    }
}

function generateEnemy() {
    let totalEnemies = Level.easyEnemies + Level.mediumEnemies + Level.hardEnemies

    if (totalEnemies <= 0) {
        Level.easyEnemies += 3
        Level.mediumEnemies += 2
        Level.hardEnemies += 1
        Level.interval *= 0.9
        Level.level += 1
        return
    }

    let randomNum = Math.floor(Math.random() * totalEnemies)

    let enemy = null

    if (randomNum < Level.easyEnemies) {
        Level.easyEnemies --
        enemy = new Enemy(10, 1, generateRandomPath(), enemy_img, 10)
    }

    else if (randomNum < Level.easyEnemies + Level.mediumEnemies) {
        Level.mediumEnemies --
        enemy = new Enemy(20, 0.75, generateRandomPath(), enemy_img, 20)
    }

    else {
        Level.hardEnemies --
        enemy = new Enemy(40, 0.6, generateRandomPath(), enemy_img, 30)
    }

    console.log(Level)

    enemies.push(enemy)
}