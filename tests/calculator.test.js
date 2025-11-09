const { add, subtract, multiply, divide } = require('../src/calculator');

describe('Calculator', () => {
  describe('add', () => {
    test('adds positive numbers', () => {
      expect(add(2, 3)).toBe(5);
    });

    test('adds negative numbers', () => {
      expect(add(-2, -3)).toBe(-5);
    });

    test('adds zero', () => {
      expect(add(5, 0)).toBe(5);
      expect(add(0, 5)).toBe(5);
    });

    test('adds decimals', () => {
      expect(add(1.5, 2.5)).toBe(4);
    });

    test('throws error for non-number inputs', () => {
      expect(() => add('2', 3)).toThrow('Both arguments must be numbers');
      expect(() => add(2, '3')).toThrow('Both arguments must be numbers');
    });
  });

  describe('subtract', () => {
    test('subtracts positive numbers', () => {
      expect(subtract(5, 3)).toBe(2);
    });

    test('subtracts negative numbers', () => {
      expect(subtract(-2, -3)).toBe(1);
    });

    test('subtracts zero', () => {
      expect(subtract(5, 0)).toBe(5);
    });

    test('throws error for non-number inputs', () => {
      expect(() => subtract('5', 3)).toThrow('Both arguments must be numbers');
    });
  });

  describe('multiply', () => {
    test('multiplies positive numbers', () => {
      expect(multiply(2, 3)).toBe(6);
    });

    test('multiplies negative numbers', () => {
      expect(multiply(-2, -3)).toBe(6);
      expect(multiply(-2, 3)).toBe(-6);
    });

    test('multiplies by zero', () => {
      expect(multiply(5, 0)).toBe(0);
    });

    test('multiplies by one', () => {
      expect(multiply(5, 1)).toBe(5);
    });

    test('throws error for non-number inputs', () => {
      expect(() => multiply('2', 3)).toThrow('Both arguments must be numbers');
    });
  });

  describe('divide', () => {
    test('divides positive numbers', () => {
      expect(divide(6, 3)).toBe(2);
    });

    test('divides negative numbers', () => {
      expect(divide(-6, -3)).toBe(2);
      expect(divide(-6, 3)).toBe(-2);
    });

    test('throws error on division by zero', () => {
      expect(() => divide(5, 0)).toThrow('Cannot divide by zero');
    });

    test('handles decimal division', () => {
      expect(divide(5, 2)).toBe(2.5);
    });

    test('throws error for non-number inputs', () => {
      expect(() => divide('6', 3)).toThrow('Both arguments must be numbers');
    });
  });
});
