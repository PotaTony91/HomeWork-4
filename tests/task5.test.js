const { sumArray, doubleArray, findMinMax } = require('../task5');

describe('Task 5: arrays', () => {
    describe('sumArray', () => {
        test('should return correct sum for the given array', () => {
            const arr = [5, 12, 7, 3, 20, 8, 15, 4, 10, 6];
            expect(sumArray(arr)).toBe(90);
        });

        test('should return 0 for empty array', () => {
            expect(sumArray([])).toBe(0);
        });

        test('should return correct sum for array with one element', () => {
            expect(sumArray([5])).toBe(5);
        });

        test('should handle negative numbers', () => {
            const arr = [-5, 12, -7, 3];
            expect(sumArray(arr)).toBe(3);
        });
    });

    describe('doubleArray', () => {
        test('should double each element of the array', () => {
            const arr = [5, 12, 7, 3, 20, 8, 15, 4, 10, 6];
            const expected = [10, 24, 14, 6, 40, 16, 30, 8, 20, 12];
            expect(doubleArray(arr)).toEqual(expected);
        });

        test('should return empty array for empty array', () => {
            expect(doubleArray([])).toEqual([]);
        });

        test('should double single element', () => {
            expect(doubleArray([5])).toEqual([10]);
        });

        test('should handle negative numbers', () => {
            const arr = [-5, 12, -7];
            const expected = [-10, 24, -14];
            expect(doubleArray(arr)).toEqual(expected);
        });

        test('should not modify the original array', () => {
            const arr = [5, 12, 7];
            doubleArray(arr);
            expect(arr).toEqual([5, 12, 7]);
        });
    });

    describe('findMinMax', () => {
        test('should return correct min and max for the given array', () => {
            const arr = [5, 12, 7, 3, 20, 8, 15, 4, 10, 6];
            const result = findMinMax(arr);
            expect(result.min).toBe(3);
            expect(result.max).toBe(20);
        });

        test('should return correct min and max for array with negative numbers', () => {
            const arr = [-5, 12, -7, 3, -20, 8];
            const result = findMinMax(arr);
            expect(result.min).toBe(-20);
            expect(result.max).toBe(12);
        });

        test('should return same value for min and max when array has one element', () => {
            const arr = [5];
            const result = findMinMax(arr);
            expect(result.min).toBe(5);
            expect(result.max).toBe(5);
        });

        test('should return null for min and max when array is empty', () => {
            const result = findMinMax([]);
            expect(result.min).toBeNull();
            expect(result.max).toBeNull();
        });

        test('should handle array with all equal values', () => {
            const arr = [7, 7, 7, 7];
            const result = findMinMax(arr);
            expect(result.min).toBe(7);
            expect(result.max).toBe(7);
        });
    });
});