const diff = require('../task6.1');

describe('Task 6.1: difference between two numbers', () => {
    test('should return positive difference when a > b', () => {
        expect(diff(25, 5)).toBe(20);
        expect(diff(10, 3)).toBe(7);
        expect(diff(100, 1)).toBe(99);
    });

    test('should return positive difference when b > a', () => {
        expect(diff(5, 25)).toBe(20);
        expect(diff(3, 10)).toBe(7);
        expect(diff(1, 100)).toBe(99);
    });

    test('should return 0 when a === b', () => {
        expect(diff(5, 5)).toBe(0);
        expect(diff(0, 0)).toBe(0);
        expect(diff(-10, -10)).toBe(0);
    });

    test('should handle negative numbers', () => {
        expect(diff(-5, -10)).toBe(5);
        expect(diff(-10, -5)).toBe(5);
        expect(diff(-5, 5)).toBe(10);
        expect(diff(5, -5)).toBe(10);
    });

    test('should handle zero correctly', () => {
        expect(diff(0, 10)).toBe(10);
        expect(diff(10, 0)).toBe(10);
        expect(diff(0, 0)).toBe(0);
    });
});