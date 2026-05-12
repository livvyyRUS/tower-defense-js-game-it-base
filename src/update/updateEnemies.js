import { background } from "../images.js"
import { enemies } from "../enemies/enemies.js"
import { Enemy } from "../enemies/enemy.js"
import { Player } from "../player.js"

export function updateEnemies() {

    
    let itemsToDelete = []

    enemies.forEach((enemy, index) => {
        let result = enemy.move()
        if (enemy.hp <= 0) {
            itemsToDelete.push(index)
            Player.money += enemy.reward
            Player.score += enemy.reward
        }
        else if (!result) {
            itemsToDelete.push(index)
            Player.hp--
        }
        
    })

    itemsToDelete = itemsToDelete.reverse()

    itemsToDelete.forEach((ind, index) => {
        enemies.splice(ind, 1)
    })
}