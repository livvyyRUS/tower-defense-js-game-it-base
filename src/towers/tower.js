import { Bullet } from "../bullets/bullet.js"
import { bullets } from "../bullets/bullets.js"
import { enemies } from "../enemies/enemies.js"
import { Enemy } from "../enemies/enemy.js"
import { ctx } from "../modules.js"
import { Player } from "../player.js"

export class Tower{
    constructor(x, y, width = 95, height = 75, damage = 0, speed = 30, price = 50, distance = 150, radius = 5) {
        this.x = x
        this.y = y
        this.width = width
        this.height = height
        this.damage = damage
        this.speed = speed
        this.count = 0
        this.price = price
        this.level = 0
        this.distance = distance
        this.radius = radius
    }

    upgrade() {
        if (Player.money >= this.price) {
            Player.money -= this.price
            this.damage ++
            this.speed -= this.speed * 0.1
            this.price *= 2
            this.level += 1
            this.distance *= 1.1
            this.radius *= 1.2
        }
    }

    get_closest() {
        let closest = 99999999
        let closest_enemy = -1
        enemies.forEach((enemy, index) => {
            let dist = Math.sqrt((this.x - enemy.x) ** 2 + (this.y - enemy.y) ** 2)
            if ((dist < closest) && dist < this.distance) {
                closest_enemy = index
                closest = dist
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
            let enemy_ind = this.get_closest()
            if (enemy_ind === -1) {
                return
            }
            if (this.level > 0) {
                let enemy = enemies[enemy_ind]
                let bullet = new Bullet(this.x, this.y, enemy, 2, this.radius, this.damage);
                bullets.push(bullet)
                this.count = 0
            }
        }
    }

    draw_range() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.distance, 0, Math.PI * 2)
        
        ctx.fillStyle = "rgba(0, 255, 0, 0.2)"
        ctx.fill()

        ctx.strokeStyle = "rgba(0, 255, 0, 0.5)"
        ctx.lineWidth = 2
        ctx.stroke()
    }

    draw() {
        // Стили текста
        ctx.fillStyle = "white"             // Цвет текста
        ctx.font = "bold 32px sans-serif"    // Шрифт и размер
        ctx.textAlign = "center"            // Центрируем по горизонтали
        ctx.textBaseline = "middle"         // Центрируем по вертикали

        // Рисуем цену точно в центре (x, y)
        ctx.fillText(`$${this.price}`, this.x, this.y)
        if (this.level > 0) {
            this.draw_range()
        }
    }

}