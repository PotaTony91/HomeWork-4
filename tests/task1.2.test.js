const getTotalLength = require('../task1.2');

describe('Task 1.2: get total length of two strings', () => {
  test('should return correct total length for normal strings', () => {
    expect(getTotalLength('Hello', 'Universe')).toBe(5 + 8); // 13
  });

  test('should return correct total length for empty strings', () => {
    expect(getTotalLength('', '')).toBe(0);
    expect(getTotalLength('', 'abc')).toBe(3);
    expect(getTotalLength('abc', '')).toBe(3);
  });

  test('should return correct total length for strings with spaces', () => {
    expect(getTotalLength('Hello ', 'World')).toBe(6 + 5); // 11
    expect(getTotalLength(' ', ' ')).toBe(2);
  });

  test('should return correct total length for strings with numbers', () => {
    expect(getTotalLength('123', '456')).toBe(6);
    expect(getTotalLength('1', '2345')).toBe(5);
  });

  test('should handle special characters correctly', () => {
    expect(getTotalLength('!@#', '$%^')).toBe(6);
  });
});