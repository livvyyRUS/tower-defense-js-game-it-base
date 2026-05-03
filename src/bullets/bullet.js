import { enemies } from "../enemies/enemies.js"
import { Enemy } from "../enemies/enemy.js"
import { ctx } from "../modules.js"
import { Player } from "../player.js"


export class Bullet {
    constructor(startX, startY, target, speed = 10, radius = 5, damage = 0) {
        this.x = startX
        this.y = startY
        this.target = target
        this.speed = speed
        this.radius = radius
        this.isDead = false
        this.damage = damage
    }

    update() {
        // Если цель умерла или пропала из массива
        if (!this.target || this.target.hp <= 0 || !enemies.includes(this.target)) {
            this.isDead = true
            return
        }

        let dx = this.target.x - this.x
        let dy = this.target.y - this.y
        let dist = Math.sqrt(dx * dx + dy * dy)

        // Когда пуля визуально долетает до цели, удаляем её
        if (dist < this.speed) {
            let ind = enemies.indexOf(this.target)
            if (ind != -1) {
                this.target.hp -= this.damage
            }
            this.isDead = true
            return
        }

        // Двигаем пулю к врагу
        this.x += (dx / dist) * this.speed
        this.y += (dy / dist) * this.speed
    }

    draw() {
        ctx.save()
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fillStyle = "yellow"
        ctx.fill()
        ctx.restore()
    }
}