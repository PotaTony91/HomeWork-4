const userInput = prompt('Введите дату в формате ДД.ММ.ГГГГ');

const parts = userInput.split('.');

const day = parseInt(parts[0]);
const month = parseInt(parts[1]) - 1;
const year = parseInt(parts[2]);

const date = new Date(year, month, day);

const dayNumber = date.getDay();

const weekDays = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];

const dayName = weekDays[dayNumber];

console.log('День недели: ' + dayName);