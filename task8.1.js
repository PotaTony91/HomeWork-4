function getDayOfWeek(dateString) {
    const parts = dateString.split('.');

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
        return null; // дата невалидна (например, 31 февраля)
    }

    const weekDays = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
    return weekDays[date.getDay()];
}

module.exports = getDayOfWeek;