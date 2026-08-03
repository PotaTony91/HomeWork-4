let monthNumber = prompt("Введите число от 1 до 12:");

monthNumber = Number(monthNumber);

if (monthNumber >= 1 && monthNumber <= 12) {
    let monthName;
    
    if (monthNumber === 1) {
        monthName = "январь";
    } else if (monthNumber === 2) {
        monthName = "февраль";
    } else if (monthNumber === 3) {
        monthName = "март";
    } else if (monthNumber === 4) {
        monthName = "апрель";
    } else if (monthNumber === 5) {
        monthName = "май";
    } else if (monthNumber === 6) {
        monthName = "июнь";
    } else if (monthNumber === 7) {
        monthName = "июль";
    } else if (monthNumber === 8) {
        monthName = "август";
    } else if (monthNumber === 9) {
        monthName = "сентябрь";
    } else if (monthNumber === 10) {
        monthName = "октябрь";
    } else if (monthNumber === 11) {
        monthName = "ноябрь";
    } else if (monthNumber === 12) {
        monthName = "декабрь";
    }
    
    console.log("Это" + monthName);
} else {
    console.log("Ошибка: Такого месяца нет");
}
