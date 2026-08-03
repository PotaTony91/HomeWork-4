// 1. Проверка даты
function checkDate(str) {
    const regex = /^\d{2}\.\d{2}\.\d{4}$/;
    return regex.test(str);
}

// 2. Проверка email
function checkEmail(str) {
    const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    return regex.test(str);
}

// 3. Проверка телефона
function checkPhone(str) {
    const regex = /^(\+7|8)\s*\(?\d{3}\)?\s*\d{3}[- ]?\d{2}[- ]?\d{2}$/;
    return regex.test(str);
}

const userInput = prompt('Введите строку для проверки:');

if (userInput === null || userInput === '') {
    console.log('Вы не ввели строку!');
} else {
    console.log('========================================');
    console.log('ПРОВЕРКА СТРОКИ: "' + userInput + '"');
    console.log('========================================');
    
    const isDate = checkDate(userInput);
    console.log('1. Является ли датой (ДД.ММ.ГГГГ)? ' + (isDate ? '✅ ДА' : '❌ НЕТ'));
    
    const isEmail = checkEmail(userInput);
    console.log('2. Является ли email? ' + (isEmail ? '✅ ДА' : '❌ НЕТ'));
    
    const isPhone = checkPhone(userInput);
    console.log('3. Является ли телефоном? ' + (isPhone ? '✅ ДА' : '❌ НЕТ'));
    
    console.log('========================================');
}