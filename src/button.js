import { button_img } from "./images.js"
import { startGame } from "./startGame.js"
import { ctx } from "./modules.js"
import { GAME_HEIGHT, GAME_WIDTH } from "./config.js"
import { canvas } from "./modules.js"

export class Button {
    constructor(x, y, width, height, image, text, action) {
        this.x = x
        this.y = y
        this.width = width
        this.height = height
        /**
         * @type {Image}
         */
        this.image = image
        this.text = text
        /**
         * @type {function action() {
            
         }}
         */
        this.action = action
        this.mouse = false
    }

    onMouseDown(event) {
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        if (
            (x > this.x - this.width / 2) && 
            (x < this.x + this.width / 2) &&
            (y > this.y - this.height / 2) && 
            (y < this.y + this.height / 2)
        )  {
            this.action()
        }
    }

    onMouseMove(event) {
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        if (
            (x > this.x - this.width / 2) && 
            (x < this.x + this.width / 2) &&
            (y > this.y - this.height / 2) && 
            (y < this.y + this.height / 2)
        )  {
            this.mouse = true
        } else {
            this.mouse = false
        }
    }

    draw() {
        if (this.mouse) {
            ctx.filter = 'brightness(80%)'; 
        }

        ctx.drawImage(
            this.image,
            this.x - this.image.width / 2,
            this.y - this.image.height / 2,
        )

        ctx.filter = "none"
        
        ctx.fillStyle = "white"             // Цвет текста
        ctx.font = "bold 32px sans-serif"    // Шрифт и размер
        ctx.textAlign = "center"            // Центрируем по горизонтали
        ctx.textBaseline = "middle"         // Центрируем по вертикали

        ctx.fillText(this.text, this.x, this.y)
        if (this.level > 0) {
            this.draw_range()
        }
    }
}

export const startButton = new Button(GAME_WIDTH / 2, GAME_HEIGHT / 3 * 2, 1000, 253, button_img, "", startGame)