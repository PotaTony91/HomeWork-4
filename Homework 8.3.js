const birth1 = '11.11.1991';
const birth2 = '20.05.1994';

function parseDate(dateStr) {

    const parts = dateStr.split('.');
    
    const day = parseInt(parts[0]);
    const month = parseInt(parts[1]) - 1;
    const year = parseInt(parts[2]);
    
    return new Date(year, month, day);
}

const date1 = parseDate(birth1);
const date2 = parseDate(birth2);

if (date1 > date2) {
    console.log('Пользователь 1 моложе');
    console.log('Дата рождения: ' + birth1);
    console.log('Пользователь 2 старше');
    console.log('Дата рождения: ' + birth2);
} else if (date1 < date2) {
    console.log('Пользователь 2 моложе');
    console.log('Дата рождения: ' + birth2);
    console.log('Пользователь 1 старше');
    console.log('Дата рождения: ' + birth1);
} else {
    console.log('Оба пользователя родились в один день!');
}