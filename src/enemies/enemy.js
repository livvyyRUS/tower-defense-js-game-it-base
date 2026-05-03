import { ctx } from "../modules.js";

export class Enemy {
    constructor(hp, speed, path, image, reward) {
        /**
         * Здоровье
         * @type {integer}
         */
        this.hp = hp
        /**
         * Скорость
         * @type {integer}
         */
        this.speed = speed
        /**
         * Массив точек, из которых состоит путь
         * @type {Array<{x: number, y: number}>}
         */
        this.path = path
        /**
         * Массив точек, из которых состоит путь
         * @type {HTMLImageElement}
         */
        this.image = image
        /**
         * Координата x
         * @type {integer}
         */
        this.x = this.path[0].x
        /**
         * Координата y
         * @type {integer}
         */
        this.y = this.path[0].y

        /**
         * Индекс текущей целевой точки из массива path
         * @type {integer}
         */
        this.point = 0

        this.reward = reward
    }

    /**
     * Перемещает врага к следующей точке пути
     */
    move() {
        // Если дошли до конца пути, прекращаем движение
        if (this.point >= this.path.length - 1) return false;

        // Целевая точка, к которой движемся
        const target = this.path[this.point + 1];

        // Расстояние до цели по осям
        const dx = target.x - this.x;
        const dy = target.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Если мы уже очень близко к цели (меньше, чем за один шаг)
        if (distance <= this.speed) {
            this.x = target.x;
            this.y = target.y;
            this.point++; // Переходим к следующему отрезку пути
        } else {
            // Движемся в сторону цели со скоростью speed
            this.x += (dx / distance) * this.speed;
            this.y += (dy / distance) * this.speed;
        }
        return true
    }

    draw() {
        ctx.drawImage(
            this.image,
            this.x - this.image.width / 2,
            this.y - this.image.height / 2,
        );
    }
}