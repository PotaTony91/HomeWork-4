const calculateCircle = require('../task9.2');

describe('Task 9.2: circle calculations', () => {
    test('should return correct circumference and area for radius 1', () => {
        const result = calculateCircle(1);
        expect(result).toEqual({
            circumference: 2 * Math.PI,
            area: Math.PI
        });
    });

    test('should return correct circumference and area for radius 5', () => {
        const result = calculateCircle(5);
        expect(result).toEqual({
            circumference: 10 * Math.PI,
            area: 25 * Math.PI
        });
    });

    test('should return correct circumference and area for radius 10', () => {
        const result = calculateCircle(10);
        expect(result).toEqual({
            circumference: 20 * Math.PI,
            area: 100 * Math.PI
        });
    });

    test('should return correct circumference and area for radius 0.5', () => {
        const result = calculateCircle(0.5);
        expect(result).toEqual({
            circumference: Math.PI,
            area: 0.25 * Math.PI
        });
    });

    test('should handle string input "5"', () => {
        const result = calculateCircle('5');
        expect(result).toEqual({
            circumference: 10 * Math.PI,
            area: 25 * Math.PI
        });
    });

    test('should handle string input "3.14"', () => {
        const result = calculateCircle('3.14');
        expect(result.circumference).toBeCloseTo(2 * Math.PI * 3.14, 5);
        expect(result.area).toBeCloseTo(Math.PI * 3.14 * 3.14, 5);
    });

    test('should return error for null input', () => {
        const result = calculateCircle(null);
        expect(result).toEqual({ error: 'Вы не ввели радиус!' });
    });

    test('should return error for undefined input', () => {
        const result = calculateCircle(undefined);
        expect(result).toEqual({ error: 'Вы не ввели радиус!' });
    });

    test('should return error for empty string input', () => {
        const result = calculateCircle('');
        expect(result).toEqual({ error: 'Вы не ввели радиус!' });
    });

    test('should return error for negative radius', () => {
        const result = calculateCircle(-5);
        expect(result).toEqual({ error: 'Радиус должен быть положительным числом!' });
    });

    test('should return error for zero radius', () => {
        const result = calculateCircle(0);
        expect(result).toEqual({ error: 'Радиус должен быть положительным числом!' });
    });

    test('should return error for non-numeric string', () => {
        const result = calculateCircle('abc');
        expect(result).toEqual({ error: 'Радиус должен быть положительным числом!' });
    });

    test('should return error for string with letters and numbers', () => {
        const result = calculateCircle('5abc');
        expect(result).toEqual({ error: 'Радиус должен быть положительным числом!' });
    });

    test('should return error for string with multiple dots', () => {
        const result = calculateCircle('5.5.5');
        expect(result).toEqual({ error: 'Радиус должен быть положительным числом!' });
    });

    test('should handle large radius 1000', () => {
        const result = calculateCircle(1000);
        expect(result).toEqual({
            circumference: 2000 * Math.PI,
            area: 1000000 * Math.PI
        });
    });

    test('should handle very small radius 0.0001', () => {
        const result = calculateCircle(0.0001);
        expect(result.circumference).toBeCloseTo(2 * Math.PI * 0.0001, 10);
        expect(result.area).toBeCloseTo(Math.PI * 0.0001 * 0.0001, 10);
    });
});