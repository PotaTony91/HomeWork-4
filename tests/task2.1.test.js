const compareNumbers = require('../task2.1');

describe('Task 2.1: compare two numbers', () => {
    test('should return the larger number when a > b', () => {
        expect(compareNumbers(25, 52)).toBe('Больше число: 52');
        expect(compareNumbers(100, 50)).toBe('Больше число: 100');
        expect(compareNumbers(-5, -10)).toBe('Больше число: -5');
        expect(compareNumbers(0, -1)).toBe('Больше число: 0');
    });

    test('should return the larger number when b > a', () => {
        expect(compareNumbers(10, 20)).toBe('Больше число: 20');
        expect(compareNumbers(-100, -50)).toBe('Больше число: -50');
        expect(compareNumbers(1, 2)).toBe('Больше число: 2');
    });

    test('should return "Числа равны" when a === b', () => {
        expect(compareNumbers(5, 5)).toBe('Числа равны');
        expect(compareNumbers(0, 0)).toBe('Числа равны');
        expect(compareNumbers(-10, -10)).toBe('Числа равны');
    });

    test('should handle negative numbers correctly', () => {
        expect(compareNumbers(-1, -1)).toBe('Числа равны');
        expect(compareNumbers(-5, -3)).toBe('Больше число: -3');
        expect(compareNumbers(-10, -20)).toBe('Больше число: -10');
    });

    test('should handle zero correctly', () => {
        expect(compareNumbers(0, 0)).toBe('Числа равны');
        expect(compareNumbers(0, 10)).toBe('Больше число: 10');
        expect(compareNumbers(-10, 0)).toBe('Больше число: 0');
    });
});