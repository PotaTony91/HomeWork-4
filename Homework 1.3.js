let number = prompt ("Введите трехзначное число");

number = Number(number);

if (number >= 100 && number <=999) {
    let hundreds = Math.floor(number / 100);
    let tens = Math.floor((number % 100) / 10);
    let units = number % 10;

    let sum = hundreds + tens + units;

    console.log("Сумма цифр числа " + number + " = " + sum);
} else {
    console.log("Ошибка: Число не трёхзначное!");
}