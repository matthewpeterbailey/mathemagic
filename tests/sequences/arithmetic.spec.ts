import { arithmeticNthTerm, arithmeticSeriesSum, isArithmeticSequence } from '../../src/index';

describe('arithmeticNthTerm', () => {
  test('counts the first term as position one', () => {
    expect(arithmeticNthTerm(7, -3, 1)).toBe(7);
    expect(arithmeticNthTerm(7, -3, 5)).toBe(-5);
  });

  test('supports fractional and zero differences', () => {
    expect(arithmeticNthTerm(-1, 0.1, 14)).toBeCloseTo(0.3);
    expect(arithmeticNthTerm(4, 0, 100)).toBe(4);
  });

  test('avoids overflow when the final term is finite', () => {
    expect(arithmeticNthTerm(-1e308, 1e308, 3)).toBe(1e308);
  });

  test.each([0, -1, 1.5, NaN, Infinity, 2 ** 53])('rejects invalid position %s', (n) => {
    expect(() => arithmeticNthTerm(1, 2, n)).toThrow('n must be a positive integer');
  });
});

describe('arithmeticSeriesSum', () => {
  test('handles empty and single-term sums', () => {
    expect(arithmeticSeriesSum(7, -3, 0)).toBe(0);
    expect(arithmeticSeriesSum(7, -3, 1)).toBe(7);
  });

  test('sums increasing, decreasing and constant sequences', () => {
    expect(arithmeticSeriesSum(2, 3, 4)).toBe(26);
    expect(arithmeticSeriesSum(3, -0.5, 5)).toBe(10);
    expect(arithmeticSeriesSum(-4, 0, 6)).toBe(-24);
  });

  test('avoids overflow when opposite terms cancel', () => {
    expect(arithmeticSeriesSum(1e308, -1e308, 3)).toBe(0);
  });

  test('preserves the smallest representable step', () => {
    expect(arithmeticSeriesSum(0, Number.MIN_VALUE, 2)).toBe(Number.MIN_VALUE);
  });

  test.each([-1, 1.5, NaN, Infinity, 2 ** 53])('rejects invalid count %s', (n) => {
    expect(() => arithmeticSeriesSum(1, 2, n)).toThrow('n must be a non-negative integer');
  });
});

test('term and sum require finite inputs', () => {
  expect(() => arithmeticNthTerm(NaN, 1, 3)).toThrow();
  expect(() => arithmeticSeriesSum(1, Infinity, 3)).toThrow();
});

describe('isArithmeticSequence', () => {
  test('requires at least two finite terms', () => {
    expect(isArithmeticSequence([])).toBe(false);
    expect(isArithmeticSequence([2])).toBe(false);
    expect(isArithmeticSequence([2, -5])).toBe(true);
    expect(isArithmeticSequence([-1e308, 1e308])).toBe(true);
    expect(isArithmeticSequence([1, NaN])).toBe(false);
    expect(isArithmeticSequence([1, 2, Infinity])).toBe(false);
  });

  test('recognizes constant, decreasing and decimal sequences', () => {
    expect(isArithmeticSequence([0, 0, 0])).toBe(true);
    expect(isArithmeticSequence([5, 2, -1, -4])).toBe(true);
    expect(isArithmeticSequence([0.1, 0.2, 0.3, 0.4])).toBe(true);
  });

  test('detects changes in the difference at different scales', () => {
    expect(isArithmeticSequence([1, 3, 5, 8])).toBe(false);
    expect(isArithmeticSequence([0, 1e-20, 3e-20])).toBe(false);
    expect(isArithmeticSequence([4e15, 4e15 + 1, 4e15 + 3])).toBe(false);
    expect(isArithmeticSequence([1e308, -1e308, 1e308])).toBe(false);
  });
});
