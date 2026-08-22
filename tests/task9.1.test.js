const isRightTriangle = require('../task9.1');

describe('Task 9.1: right triangle check', () => {
    test('should return true for a right triangle (3, 4, 5)', () => {
        const result = isRightTriangle(3, 4, 5);
        expect(result.isRight).toBe(true);
        expect(result.hypo).toBe(5);
        expect(result.leg1).toBe(3);
        expect(result.leg2).toBe(4);
    });

    test('should return true for a right triangle (5, 12, 13)', () => {
        const result = isRightTriangle(5, 12, 13);
        expect(result.isRight).toBe(true);
        expect(result.hypo).toBe(13);
        expect(result.leg1).toBe(5);
        expect(result.leg2).toBe(12);
    });

    test('should return true for a right triangle (8, 15, 17)', () => {
        const result = isRightTriangle(8, 15, 17);
        expect(result.isRight).toBe(true);
        expect(result.hypo).toBe(17);
        expect(result.leg1).toBe(8);
        expect(result.leg2).toBe(15);
    });

    test('should return true for a right triangle (7, 24, 25)', () => {
        const result = isRightTriangle(7, 24, 25);
        expect(result.isRight).toBe(true);
        expect(result.hypo).toBe(25);
        expect(result.leg1).toBe(7);
        expect(result.leg2).toBe(24);
    });

    test('should return false for a non-right triangle (2, 3, 4)', () => {
        const result = isRightTriangle(2, 3, 4);
        expect(result.isRight).toBe(false);
        expect(result.hypo).toBe(4);
        expect(result.leg1).toBe(2);
        expect(result.leg2).toBe(3);
    });

    test('should return false for a non-right triangle (3, 5, 6)', () => {
        const result = isRightTriangle(3, 5, 6);
        expect(result.isRight).toBe(false);
        expect(result.hypo).toBe(6);
        expect(result.leg1).toBe(3);
        expect(result.leg2).toBe(5);
    });

    // === ТРЕУГОЛЬНИКИ С РАВНЫМИ СТОРОНАМИ ===
test('should return false for an equilateral triangle (3, 3, 3)', () => {
    const result = isRightTriangle(3, 3, 3);
    expect(result.isRight).toBe(false);
    expect(result.hypo).toBeNull();
    expect(result.leg1).toBeNull();
    expect(result.leg2).toBeNull();
});

test('should return false for a triangle with two equal sides (5, 5, 6) - not right but has hypotenuse', () => {
    const result = isRightTriangle(5, 5, 6);
    expect(result.isRight).toBe(false);
    expect(result.hypo).toBe(6);
    expect(result.leg1).toBe(5);
    expect(result.leg2).toBe(5);
});

test('should return false for a triangle with two equal sides (6, 5, 5) - not right but has hypotenuse', () => {
    const result = isRightTriangle(6, 5, 5);
    expect(result.isRight).toBe(false);
    expect(result.hypo).toBe(6);
    expect(result.leg1).toBe(5);
    expect(result.leg2).toBe(5);
});

    test('should return false for triangle with negative side (-3, 4, 5)', () => {
        const result = isRightTriangle(-3, 4, 5);
        expect(result.isRight).toBe(false);
        expect(result.hypo).toBeNull();
        expect(result.leg1).toBeNull();
        expect(result.leg2).toBeNull();
    });

    test('should return false for triangle with zero side (0, 4, 5)', () => {
        const result = isRightTriangle(0, 4, 5);
        expect(result.isRight).toBe(false);
        expect(result.hypo).toBeNull();
        expect(result.leg1).toBeNull();
        expect(result.leg2).toBeNull();
    });

    test('should return false for triangle with two negative sides (-3, -4, 5)', () => {
        const result = isRightTriangle(-3, -4, 5);
        expect(result.isRight).toBe(false);
        expect(result.hypo).toBeNull();
        expect(result.leg1).toBeNull();
        expect(result.leg2).toBeNull();
    });

    test('should handle large numbers (9, 40, 41)', () => {
        const result = isRightTriangle(9, 40, 41);
        expect(result.isRight).toBe(true);
        expect(result.hypo).toBe(41);
        expect(result.leg1).toBe(9);
        expect(result.leg2).toBe(40);
    });

    test('should handle large numbers (11, 60, 61)', () => {
        const result = isRightTriangle(11, 60, 61);
        expect(result.isRight).toBe(true);
        expect(result.hypo).toBe(61);
        expect(result.leg1).toBe(11);
        expect(result.leg2).toBe(60);
    });

    test('should return same result regardless of argument order', () => {
        const result1 = isRightTriangle(3, 4, 5);
        const result2 = isRightTriangle(4, 5, 3);
        const result3 = isRightTriangle(5, 3, 4);
        const result4 = isRightTriangle(5, 4, 3);
        const result5 = isRightTriangle(4, 3, 5);
        const result6 = isRightTriangle(3, 5, 4);
        
        expect(result1.isRight).toBe(true);
        expect(result2.isRight).toBe(true);
        expect(result3.isRight).toBe(true);
        expect(result4.isRight).toBe(true);
        expect(result5.isRight).toBe(true);
        expect(result6.isRight).toBe(true);
        
        expect(result1.hypo).toBe(5);
        expect(result2.hypo).toBe(5);
        expect(result3.hypo).toBe(5);
    });
});