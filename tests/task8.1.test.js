const getDayOfWeek = require('../task8.1');

describe('Task 8.1: get day of week by date', () => {
    test('should return correct day for a valid date', () => {
        expect(getDayOfWeek('25.12.2024')).toBe('среда');
        expect(getDayOfWeek('01.01.2024')).toBe('понедельник');
        expect(getDayOfWeek('09.05.2024')).toBe('четверг');
    });

    test('should return correct day for today\'s date', () => {
        const today = new Date();
        const day = String(today.getDate()).padStart(2, '0');
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const year = today.getFullYear();
        const dateString = `${day}.${month}.${year}`;
        
        const weekDays = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
        expect(getDayOfWeek(dateString)).toBe(weekDays[today.getDay()]);
    });

    test('should return null for invalid date format', () => {
        expect(getDayOfWeek('25-12-2024')).toBeNull();
        expect(getDayOfWeek('25.12.2024.00')).toBeNull();
        expect(getDayOfWeek('')).toBeNull();
    });

    test('should return null for invalid date values', () => {
        expect(getDayOfWeek('31.02.2024')).toBeNull();
        expect(getDayOfWeek('32.01.2024')).toBeNull();
        expect(getDayOfWeek('00.01.2024')).toBeNull();
        expect(getDayOfWeek('01.13.2024')).toBeNull();
    });

    test('should return null if parts are not numbers', () => {
        expect(getDayOfWeek('dd.mm.yyyy')).toBeNull();
        expect(getDayOfWeek('01.abc.2024')).toBeNull();
    });

    test('should handle leap years correctly', () => {
        expect(getDayOfWeek('29.02.2024')).toBe('четверг');
        expect(getDayOfWeek('29.02.2023')).toBeNull();
    });

    test('should return correct day for year 2000', () => {
        expect(getDayOfWeek('01.01.2000')).toBe('суббота');
        expect(getDayOfWeek('29.02.2000')).toBe('вторник');
    });
});