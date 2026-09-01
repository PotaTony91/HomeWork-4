const sumRange = require('../task3.1');

describe('Task 3.1: sum of numbers in a range', () => {
    test('should return correct sum for range 50 to 100', () => {
        // Сумма чисел от 50 до 100 = (50 + 100) * 51 / 2 = 3825
        expect(sumRange(50, 100)).toBe(3825);
    });

    test('should return correct sum for range 1 to 10', () => {
        expect(sumRange(1, 10)).toBe(55);
    });

    test('should return correct sum for range 5 to 5 (single number)', () => {
        expect(sumRange(5, 5)).toBe(5);
    });

    test('should return 0 for range where start > end', () => {
        expect(sumRange(10, 5)).toBe(0);
    });

    test('should handle negative numbers', () => {
        expect(sumRange(-10, -5)).toBe(-45); // -10 + -9 + -8 + -7 + -6 + -5 = -45
    });

    test('should handle zero in range', () => {
        expect(sumRange(-5, 5)).toBe(0); // -5 + -4 + ... + 4 + 5 = 0
    });

    test('should handle large range correctly', () => {
        expect(sumRange(1, 1000)).toBe(500500);
    });
});