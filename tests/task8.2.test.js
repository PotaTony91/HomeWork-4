const getMinutesSinceMidnight = require('../task8.2');

describe('Task 8.2: minutes since midnight', () => {
    test('should return correct minutes for full hours', () => {
        expect(getMinutesSinceMidnight(0, 0)).toBe(0);
        expect(getMinutesSinceMidnight(1, 0)).toBe(60);
        expect(getMinutesSinceMidnight(12, 0)).toBe(720);
        expect(getMinutesSinceMidnight(23, 0)).toBe(1380);
    });

    test('should return correct minutes for hours with minutes', () => {
        expect(getMinutesSinceMidnight(0, 30)).toBe(30);
        expect(getMinutesSinceMidnight(1, 30)).toBe(90);
        expect(getMinutesSinceMidnight(12, 45)).toBe(765);
        expect(getMinutesSinceMidnight(23, 59)).toBe(1439);
    });

    test('should return null for invalid hours', () => {
        expect(getMinutesSinceMidnight(-1, 0)).toBeNull();
        expect(getMinutesSinceMidnight(24, 0)).toBeNull();
        expect(getMinutesSinceMidnight(99, 0)).toBeNull();
    });

    test('should return null for invalid minutes', () => {
        expect(getMinutesSinceMidnight(0, -1)).toBeNull();
        expect(getMinutesSinceMidnight(0, 60)).toBeNull();
        expect(getMinutesSinceMidnight(0, 99)).toBeNull();
    });

    test('should handle edge cases correctly', () => {
        expect(getMinutesSinceMidnight(0, 0)).toBe(0);
        expect(getMinutesSinceMidnight(23, 59)).toBe(1439);
    });

    test('should return null if any argument is not a number', () => {
        expect(getMinutesSinceMidnight('a', 0)).toBeNull();
        expect(getMinutesSinceMidnight(0, 'b')).toBeNull();
        expect(getMinutesSinceMidnight(null, 0)).toBeNull();
        expect(getMinutesSinceMidnight(0, undefined)).toBeNull();
    });
});