export let Level = {
    level: 1,
    easyEnemies: 8,
    mediumEnemies: 6, 
    hardEnemies: 4,
    interval: 300,
    count: 0
}

export let baseLevel = {
    level: 1,
    easyEnemies: 8,
    mediumEnemies: 6, 
    hardEnemies: 4,
    interval: 300,
    count: 0
}

export function resetLevel() {
    Level = baseLevel
}