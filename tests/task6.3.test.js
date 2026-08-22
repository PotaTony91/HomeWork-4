const pow = require('../task6.3');

describe('Task 6.3: power function', () => {
    test('should return correct result for positive exponent', () => {
        expect(pow(5, 2)).toBe(25);
        expect(pow(2, 3)).toBe(8);
        expect(pow(3, 4)).toBe(81);
        expect(pow(10, 1)).toBe(10);
    });

    test('should return 1 for exponent 0', () => {
        expect(pow(5, 0)).toBe(1);
        expect(pow(0, 0)).toBe(1);
        expect(pow(123, 0)).toBe(1);
    });

    test('should return correct result for negative exponent', () => {
        expect(pow(5, -2)).toBeCloseTo(0.04);
        expect(pow(2, -3)).toBeCloseTo(0.125);
        expect(pow(10, -1)).toBeCloseTo(0.1);
    });

    test('should handle base 0 correctly', () => {
        expect(pow(0, 5)).toBe(0);
        expect(pow(0, 0)).toBe(1);
        expect(pow(0, -2)).toBe(Infinity);
    });

    test('should handle base 1 correctly', () => {
        expect(pow(1, 100)).toBe(1);
        expect(pow(1, -100)).toBe(1);
        expect(pow(1, 0)).toBe(1);
    });

    test('should handle negative base correctly', () => {
        expect(pow(-2, 3)).toBe(-8);
        expect(pow(-2, 2)).toBe(4);
        expect(pow(-2, 0)).toBe(1);
        expect(pow(-2, -2)).toBeCloseTo(0.25);
    });
});