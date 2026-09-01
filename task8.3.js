function parseDate(dateStr) {
    const parts = dateStr.split('.');
    
    if (parts.length !== 3) {
        return null;
    }
    
    const day = parseInt(parts[0]);
    const month = parseInt(parts[1]) - 1;
    const year = parseInt(parts[2]);
    
    if (isNaN(day) || isNaN(month) || isNaN(year)) {
        return null;
    }
    
    const date = new Date(year, month, day);
    
    if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) {
        return null;
    }
    
    return date;
}

function compareDates(dateStr1, dateStr2) {
    const date1 = parseDate(dateStr1);
    const date2 = parseDate(dateStr2);
    
    if (date1 === null || date2 === null) {
        return { error: 'Неверный формат даты' };
    }
    
    if (date1 > date2) {
        return {
            younger: 'Пользователь 1',
            older: 'Пользователь 2',
            youngerDate: dateStr1,
            olderDate: dateStr2
        };
    } else if (date1 < date2) {
        return {
            younger: 'Пользователь 2',
            older: 'Пользователь 1',
            youngerDate: dateStr2,
            olderDate: dateStr1
        };
    } else {
        return {
            equal: true,
            message: 'Оба пользователя родились в один день!'
        };
    }
}

module.exports = { parseDate, compareDates };