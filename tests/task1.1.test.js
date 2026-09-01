const calculate = require('../task1.1');

describe('Task 1: calculate sum and product', () => {
  test('should return correct sum and product for positive numbers', () => {
    const result = calculate(5, 20);
    expect(result.sum).toBe(25);
    expect(result.product).toBe(100);
  });

  test('should return correct sum and product for negative numbers', () => {
    const result = calculate(-5, 10);
    expect(result.sum).toBe(5);
    expect(result.product).toBe(-50);
  });

  test('should return correct sum and product for zero', () => {
    const result = calculate(0, 10);
    expect(result.sum).toBe(10);
    expect(result.product).toBe(0);
  });

  test('should work with decimal numbers', () => {
    const result = calculate(2.5, 4);
    expect(result.sum).toBeCloseTo(6.5);
    expect(result.product).toBeCloseTo(10);
  });

  test('should return 0 for both sum and product when both numbers are zero', () => {
    const result = calculate(0, 0);
    expect(result.sum).toBe(0);
    expect(result.product).toBe(0);
  });
});