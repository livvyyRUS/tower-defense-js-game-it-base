import { enemies } from "../enemies/enemies.js"
import { Enemy } from "../enemies/enemy.js"
import { Player } from "../player.js"

export class Tower{
    constructor(x, y, width, height, damage, speed, price) {
        this.x = x
        this.y = y
        this.width = width
        this.height = height
        this.damage = damage
        this.speed = speed
        this.count = 0
        this.price = price
        this.level = 0
    }

    upgrade() {
        if (Player.money >= this.price) {
            Player.money -= this.price
            this.damage ++
            this.speed -= this.speed
            this.price *= 2
            this.level += 1
        }
    }

    get_closest() {
        let closest = 99999999
        let closest_enemy = null
        enemies.forEach((enemy, index) => {
            dist = Math.sqrt((this.x - enemy.x) ** 2 + (this.y - enemy.y) ** 2)
            if (dist < closest) {
                closest_enemy = enemy
            }
        });
        return closest_enemy
    }

    update() {
        this.count ++
        if (this.count >= this.speed) {
            /**
             * @type {Enemy}
             */
            let enemy = this.get_closest()
            enemy.hp -= this.damage
            this.count = 0
        }
        
    }
}