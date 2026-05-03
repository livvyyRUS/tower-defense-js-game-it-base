export const background = new Image();
background.src = "/assets/background.png"; 

background.onload = () => {
    console.log("Изображение загружено и готово к использованию");
};