let start_path1 = [
    { x: 100, y: 160 },
    { x: 330, y: 160 },
    { x: 330, y: 270 },
    { x: 560, y: 270 },
    { x: 560, y: 430 }
];

let start_path2 = [
    { x: 100, y: 560 },
    { x: 270, y: 560 },
    { x: 320, y: 515 }
];

let start_path3 = [
    { x: 100, y: 960 },
    { x: 220, y: 960 },
    { x: 266, y: 900 },
    { x: 415, y: 900 },
    { x: 415, y: 700 },
    { x: 270, y: 700 },
    { x: 270, y: 560 },
    { x: 320, y: 515 }
];

let middle_path = [
    { x: 480, y: 515 },
    {x: 540, y: 580},
    {x: 660, y: 580}
]

let end_path1 = [
    {x: 790, y: 580},
    {x: 790, y: 400},
    {x: 700, y: 400},
    {x: 700, y: 230},
    {x: 970, y: 230},
    {x: 970, y: 300},
    {x: 1140, y: 300},
    {x: 1140, y: 415},
    {x: 1040, y: 415}
]

let end_path2 = [
    {x: 660, y: 750},
    {x: 880, y: 750},
    {x: 880, y: 600},
    {x: 1040, y: 590}
]

let end_path3 = [
    {x: 660, y: 750},
    {x: 780, y: 750},
    {x: 780, y: 940},
    {x: 960, y: 940},
    {x: 960, y: 880},
    {x: 1125, y: 880},
    {x: 1125, y: 700},
    {x: 1040, y: 700}
]

let full_end_path = [
    {x: 1040, y: 560},
    {x: 1140, y: 560}
]

// Входные данные
const start_paths = [start_path1, start_path2, start_path3];
const end_paths = [end_path1, end_path2, end_path3];

// Функция для получения случайного элемента из массива
function getRandomElement(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// Функция генерации случайного полного пути
export function generateRandomPath() {
    const randomStart = getRandomElement(start_paths);
    const randomEnd = getRandomElement(end_paths);

    // Соединяем массивы точек в один
    return [
        ...randomStart,
        ...middle_path,
        ...randomEnd,
        ...full_end_path
    ];
}

// Пример использования:
const fullPath = generateRandomPath();
console.log(fullPath);
