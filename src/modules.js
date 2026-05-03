import { GAME_WIDTH, GAME_HEIGHT } from "./config.js"

export const canvas = document.createElement("canvas")
document.body.appendChild(canvas)

canvas.width = GAME_WIDTH
canvas.height = GAME_HEIGHT

export const ctx = canvas.getContext("2d")