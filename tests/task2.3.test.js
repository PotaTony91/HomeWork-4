const circleFitsInSquare = require('../task2.3');

describe('Task 2.3: circle fits in square', () => {
    test('should return true when circle fits in square', () => {
        const result = circleFitsInSquare(75, 100);
        expect(result.fits).toBe(true);
        expect(result.diameter).toBeCloseTo(9.77, 2);
        expect(result.side).toBe(10);
    });

    test('should return false when circle does not fit in square', () => {
        const result = circleFitsInSquare(100, 75);
        expect(result.fits).toBe(false);
        expect(result.diameter).toBeCloseTo(11.28, 2);
        expect(result.side).toBeCloseTo(8.66, 2);
    });

    test('should return true when circle exactly fits in square', () => {
        const area = 50;
        const radius = Math.sqrt(area / Math.PI);
        const diameter = 2 * radius;
        const side = diameter;
        const squareArea = side * side;
        
        const result = circleFitsInSquare(area, squareArea);
        expect(result.fits).toBe(true);
    });

    test('should handle very small values where circle does not fit', () => {
        const result = circleFitsInSquare(0.01, 0.01);
        expect(result.fits).toBe(false); // круг не помещается
        expect(result.diameter).toBeCloseTo(0.1128, 2);
        expect(result.side).toBeCloseTo(0.1, 2);
    });

    test('should handle very large values where circle fits', () => {
        const result = circleFitsInSquare(1000000, 2000000);
        expect(result.fits).toBe(true);
        expect(result.diameter).toBeCloseTo(1128.38, 2);
        expect(result.side).toBeCloseTo(1414.21, 2);
    });
});