const getMonthName = require('../task2.2');

describe('Task 2.2: get month name by number', () => {
    test('should return correct month names for valid numbers', () => {
        expect(getMonthName(1)).toBe('январь');
        expect(getMonthName(2)).toBe('февраль');
        expect(getMonthName(3)).toBe('март');
        expect(getMonthName(4)).toBe('апрель');
        expect(getMonthName(5)).toBe('май');
        expect(getMonthName(6)).toBe('июнь');
        expect(getMonthName(7)).toBe('июль');
        expect(getMonthName(8)).toBe('август');
        expect(getMonthName(9)).toBe('сентябрь');
        expect(getMonthName(10)).toBe('октябрь');
        expect(getMonthName(11)).toBe('ноябрь');
        expect(getMonthName(12)).toBe('декабрь');
    });

    test('should return null for numbers less than 1', () => {
        expect(getMonthName(0)).toBeNull();
        expect(getMonthName(-1)).toBeNull();
        expect(getMonthName(-10)).toBeNull();
    });

    test('should return null for numbers greater than 12', () => {
        expect(getMonthName(13)).toBeNull();
        expect(getMonthName(20)).toBeNull();
        expect(getMonthName(100)).toBeNull();
    });

    test('should handle decimal numbers as invalid', () => {
        expect(getMonthName(1.5)).toBeNull();
        expect(getMonthName(7.2)).toBeNull();
        expect(getMonthName(12.9)).toBeNull();
    });

    test('should handle zero correctly', () => {
        expect(getMonthName(0)).toBeNull();
    });
});