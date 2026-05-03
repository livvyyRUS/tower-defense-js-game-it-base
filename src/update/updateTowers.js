import { towers } from "../towers/towers.js"

export function updateTowers() {
    towers.forEach((tower, index) => {
        tower.update()
    })
}