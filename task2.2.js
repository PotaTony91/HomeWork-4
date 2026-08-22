function getMonthName(monthNumber) {
    // Проверяем, что число целое и в диапазоне 1–12
    if (Number.isInteger(monthNumber) && monthNumber >= 1 && monthNumber <= 12) {
        const months = [
            "январь", "февраль", "март", "апрель", "май", "июнь",
            "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"
        ];
        return months[monthNumber - 1];
    } else {
        return null;
    }
}

module.exports = getMonthName;