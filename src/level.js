export let Level = {
    level: 1,
    easyEnemies: 8,
    mediumEnemies: 6,
    hardEnemies: 4,
    interval: 300,
    count: 0
}

const INITIAL_CONFIG = {
    level: 1,
    easyEnemies: 8,
    mediumEnemies: 6,
    hardEnemies: 4,
    interval: 300,
    count: 0
}

export function resetLevel() {
    Level.level = INITIAL_CONFIG.level
    Level.easyEnemies = INITIAL_CONFIG.easyEnemies
    Level.mediumEnemies = INITIAL_CONFIG.mediumEnemies
    Level.hardEnemies = INITIAL_CONFIG.hardEnemies
    Level.interval = INITIAL_CONFIG.interval
    Level.count = INITIAL_CONFIG.count
}