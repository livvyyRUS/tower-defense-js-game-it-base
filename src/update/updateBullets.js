import { bullets } from "../bullets/bullets.js"

export function updateBullets() {
    let itemsToDelete = []

    bullets.forEach((bullet, index) => {
        bullet.update()
        if (bullet.isDead == true) {
            itemsToDelete.push(index)
        }
    })
    
    itemsToDelete = itemsToDelete.reverse()
    
    itemsToDelete.forEach((ind, index) => {
        bullets.splice(ind, 1)
    })
}