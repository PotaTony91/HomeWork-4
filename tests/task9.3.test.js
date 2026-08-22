const solveQuadratic = require('../task9.3');

describe('Task 9.3: quadratic equation solver', () => {
    test('should return two roots for x² - 5x + 6 = 0', () => {
        const result = solveQuadratic(1, -5, 6);
        expect(result.rootCount).toBe(2);
        expect(result.discriminant).toBe(1);
        expect(result.roots).toEqual([3, 2]);
    });

    test('should return two roots for 2x² - 8x + 6 = 0', () => {
        const result = solveQuadratic(2, -8, 6);
        expect(result.rootCount).toBe(2);
        expect(result.discriminant).toBe(16);
        expect(result.roots).toEqual([3, 1]);
    });

    test('should return two roots for x² - 4x - 5 = 0', () => {
        const result = solveQuadratic(1, -4, -5);
        expect(result.rootCount).toBe(2);
        expect(result.discriminant).toBe(36);
        expect(result.roots).toEqual([5, -1]);
    });

    test('should return one root for x² - 6x + 9 = 0', () => {
        const result = solveQuadratic(1, -6, 9);
        expect(result.rootCount).toBe(1);
        expect(result.discriminant).toBe(0);
        expect(result.roots).toEqual([3]);
    });

    test('should return one root for 4x² - 4x + 1 = 0', () => {
        const result = solveQuadratic(4, -4, 1);
        expect(result.rootCount).toBe(1);
        expect(result.discriminant).toBe(0);
        expect(result.roots).toEqual([0.5]);
    });

    test('should return no roots for x² + x + 1 = 0', () => {
        const result = solveQuadratic(1, 1, 1);
        expect(result.rootCount).toBe(0);
        expect(result.discriminant).toBe(-3);
        expect(result.roots).toEqual([]);
    });

    test('should return no roots for 2x² + 3x + 5 = 0', () => {
        const result = solveQuadratic(2, 3, 5);
        expect(result.rootCount).toBe(0);
        expect(result.discriminant).toBe(-31);
        expect(result.roots).toEqual([]);
    });

    test('should return error if a is not a number', () => {
        const result = solveQuadratic('abc', -5, 6);
        expect(result).toEqual({ error: 'Все коэффициенты должны быть числами!' });
    });

    test('should return error if b is not a number', () => {
        const result = solveQuadratic(1, 'abc', 6);
        expect(result).toEqual({ error: 'Все коэффициенты должны быть числами!' });
    });

    test('should return error if c is not a number', () => {
        const result = solveQuadratic(1, -5, 'abc');
        expect(result).toEqual({ error: 'Все коэффициенты должны быть числами!' });
    });

    test('should return error if a is null', () => {
        const result = solveQuadratic(null, -5, 6);
        expect(result).toEqual({ error: 'Все коэффициенты должны быть числами!' });
    });

    test('should return error if a is undefined', () => {
        const result = solveQuadratic(undefined, -5, 6);
        expect(result).toEqual({ error: 'Все коэффициенты должны быть числами!' });
    });

    test('should return error if a === 0', () => {
        const result = solveQuadratic(0, -5, 6);
        expect(result).toEqual({ error: 'Коэффициент a не может быть равен нулю!' });
    });

    test('should return two roots for 2x² + 5x - 3 = 0', () => {
        const result = solveQuadratic(2, 5, -3);
        expect(result.rootCount).toBe(2);
        expect(result.discriminant).toBe(49);
        expect(result.roots).toEqual([0.5, -3]);
    });

    test('should handle large numbers', () => {
        const result = solveQuadratic(1, 1000, 1);
        expect(result.rootCount).toBe(2);
        expect(result.discriminant).toBe(999996);
        expect(result.roots.length).toBe(2);
    });

    test('should handle decimal coefficients', () => {
        const result = solveQuadratic(0.5, -3, 2);
        expect(result.rootCount).toBe(2);
        expect(result.discriminant).toBe(5);
        expect(result.roots[0]).toBeCloseTo(5.236, 3);
        expect(result.roots[1]).toBeCloseTo(0.764, 3);
    });
});