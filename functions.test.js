const { capitalize, reverseString, calculator, caesarCipher, analyzeArray } = require('./functions');

describe('capitalize', () => {
  test('capitalizes first character of a string', () => {
    expect(capitalize('hello')).toBe('Hello');
  });
  test('handles single character strings', () => {
    expect(capitalize('a')).toBe('A');
  });
  test('handles empty strings', () => {
    expect(capitalize('')).toBe('');
  });
  test('handles already capitalized strings', () => {
    expect(capitalize('Hello')).toBe('Hello');
  });
  test('handles non-string inputs', () => {
    expect(capitalize(123)).toBe(123);
  });
});

describe('reverseString', () => {
  test('reverses a string', () => {
    expect(reverseString('hello')).toBe('olleh');
  });
  test('handles single character strings', () => {
    expect(reverseString('a')).toBe('a');
  });
  test('handles empty strings', () => {
    expect(reverseString('')).toBe('');
  });
  test('handles non-string inputs', () => {
    expect(reverseString(123)).toBe(123);
  });
});

describe('calculator', () => {
  test('adds two numbers', () => {
    expect(calculator.add(2, 3)).toBe(5);
  });
  test('subtracts two numbers', () => {
    expect(calculator.subtract(5, 3)).toBe(2);
  });
  test('multiplies two numbers', () => {
    expect(calculator.multiply(4, 3)).toBe(12);
  });
  test('divides two numbers', () => {
    expect(calculator.divide(6, 2)).toBe(3);
  });
  test('throws error on division by zero', () => {
    expect(() => calculator.divide(5, 0)).toThrow('Division by zero');
  });
});

describe('caesarCipher', () => {
  test('shifts letters by given factor', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
  });
  test('preserves case', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
  });
  test('preserves punctuation and spaces', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
  });
  test('handles wrapping from z to a', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
  });
  test('handles negative shifts', () => {
    expect(caesarCipher('abc', -3)).toBe('xyz');
  });
  test('handles empty strings', () => {
    expect(caesarCipher('', 3)).toBe('');
  });
  test('handles non-string inputs', () => {
    expect(caesarCipher(123, 3)).toBe(123);
  });
});

describe('analyzeArray', () => {
  test('returns correct object for valid array', () => {
    const result = analyzeArray([1, 8, 3, 4, 2, 6]);
    expect(result).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6
    });
  });
  test('handles single element array', () => {
    expect(analyzeArray([5])).toEqual({
      average: 5,
      min: 5,
      max: 5,
      length: 1
    });
  });
  test('handles empty array', () => {
    expect(analyzeArray([])).toEqual({
      average: null,
      min: null,
      max: null,
      length: 0
    });
  });
  test('handles non-array inputs', () => {
    expect(analyzeArray('not an array')).toEqual({
      average: null,
      min: null,
      max: null,
      length: 0
    });
  });
});