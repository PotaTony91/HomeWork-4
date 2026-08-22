const sumOfDigits = require('../task1.3');

describe('Task 1.3: sum of digits of a three-digit number', () => {
    test('should return correct sum for normal three-digit numbers', () => {
        expect(sumOfDigits(123)).toBe(6);
        expect(sumOfDigits(456)).toBe(15);
        expect(sumOfDigits(999)).toBe(27);
        expect(sumOfDigits(100)).toBe(1);
    });

    test('should return null for numbers less than 100', () => {
        expect(sumOfDigits(99)).toBeNull();
        expect(sumOfDigits(1)).toBeNull();
        expect(sumOfDigits(0)).toBeNull();
        expect(sumOfDigits(-5)).toBeNull();
    });

    test('should return null for numbers greater than 999', () => {
        expect(sumOfDigits(1000)).toBeNull();
        expect(sumOfDigits(2000)).toBeNull();
        expect(sumOfDigits(9999)).toBeNull();
    });

    test('should handle numbers with zeros correctly', () => {
        expect(sumOfDigits(101)).toBe(2);
        expect(sumOfDigits(110)).toBe(2);
        expect(sumOfDigits(200)).toBe(2);
        expect(sumOfDigits(909)).toBe(18);
    });

    test('should work with negative numbers (return null)', () => {
        expect(sumOfDigits(-123)).toBeNull();
        expect(sumOfDigits(-999)).toBeNull();
    });
});