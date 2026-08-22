const averageOfOddNumbers = require('../task3.3');

describe('Task 3.3: average of odd numbers', () => {
    test('should return correct average for X = 5', () => {
        // Нечётные числа от 1 до 5: 1, 3, 5 → среднее = 3
        expect(averageOfOddNumbers(5)).toBe(3);
    });

    test('should return correct average for X = 10', () => {
        // Нечётные числа от 1 до 10: 1, 3, 5, 7, 9 → среднее = 5
        expect(averageOfOddNumbers(10)).toBe(5);
    });

    test('should return correct average for X = 1', () => {
        // Нечётные числа от 1 до 1: 1 → среднее = 1
        expect(averageOfOddNumbers(1)).toBe(1);
    });

    test('should return correct average for X = 2', () => {
        // Нечётные числа от 1 до 2: 1 → среднее = 1
        expect(averageOfOddNumbers(2)).toBe(1);
    });

    test('should return null for X = 0', () => {
        expect(averageOfOddNumbers(0)).toBeNull();
    });

    test('should return null for negative numbers', () => {
        expect(averageOfOddNumbers(-5)).toBeNull();
        expect(averageOfOddNumbers(-1)).toBeNull();
    });

    test('should return null for non-integer numbers', () => {
        expect(averageOfOddNumbers(3.5)).toBeNull();
        expect(averageOfOddNumbers(7.2)).toBeNull();
    });

    test('should return correct average for X = 9', () => {
        // Нечётные числа от 1 до 9: 1, 3, 5, 7, 9 → среднее = 5
        expect(averageOfOddNumbers(9)).toBe(5);
    });

    test('should return correct average for X = 100', () => {
        // Нечётные числа от 1 до 100: 1, 3, 5, ..., 99 → среднее = 50
        expect(averageOfOddNumbers(100)).toBe(50);
    });
});