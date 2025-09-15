'use strict'

function startGame(){

    const secretNumber = 50;
   

    function guessNumber(){

         const userInput = prompt("Угадай число от 1 до 100");

        if (userInput === null) {
            alert("Игра окончена");
            return;
        }
        
        const userNumber = userInput;
        
        // Проверяем, является ли ввод числом
        if (isNaN(userNumber)) {
            alert("Введи число!");
            guessNumber(); // Рекурсивный вызов
            return;
        }
        
        // Проверяем угадал ли пользователь
        if (userNumber === secretNumber) {
            alert("Поздравляю, Вы угадали!!!");
            return;
        }
        
        // Даем подсказку и продолжаем игру
        if (userNumber > secretNumber) {
            alert("Загаданное число меньше");
            
        } else {
            alert("Загаданное число больше");
        }

        guessNumber();

    }

    guessNumber();

}
startGame();