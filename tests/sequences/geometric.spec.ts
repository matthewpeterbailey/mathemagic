import { geometricNthTerm, geometricSeriesSum, isGeometricSequence } from '../../src/index';

describe('geometricNthTerm', () => {
  test('counts from the first term', () => {
    expect(geometricNthTerm(3, 2, 1)).toBe(3);
    expect(geometricNthTerm(3, 2, 5)).toBe(48);
    expect(geometricNthTerm(2, -3, 4)).toBe(-54);
    expect(geometricNthTerm(8, 0.5, 3)).toBe(2);
  });

  test('handles zero terms and zero ratios', () => {
    expect(geometricNthTerm(0, 2, 2000)).toBe(0);
    expect(geometricNthTerm(-5, 0, 1)).toBe(-5);
    expect(geometricNthTerm(-5, 0, 2)).toBe(0);
  });

  test('keeps representable terms when the power alone overflows or underflows', () => {
    expect(geometricNthTerm(1e-200, -1e200, 3) / 1e200).toBeCloseTo(1, 12);
    expect(geometricNthTerm(1e200, 1e-200, 3) / 1e-200).toBeCloseTo(1, 12);
  });

  test.each([0, -1, 1.5, NaN, Infinity])('rejects invalid position %p', (n) => {
    expect(() => geometricNthTerm(1, 2, n)).toThrow('n must be a positive integer');
  });
});

describe('geometricSeriesSum', () => {
  test('sums the first n terms', () => {
    expect(geometricSeriesSum(3, 2, 5)).toBe(93);
    expect(geometricSeriesSum(8, 0.5, 4)).toBe(15);
    expect(geometricSeriesSum(2, -3, 4)).toBe(-40);
  });

  test('handles empty, constant, alternating and zero sequences', () => {
    expect(geometricSeriesSum(5, 2, 0)).toBe(0);
    expect(geometricSeriesSum(-3, 1, 4)).toBe(-12);
    expect(geometricSeriesSum(5, -1, 10)).toBe(0);
    expect(geometricSeriesSum(5, -1, 11)).toBe(5);
    expect(geometricSeriesSum(5, 0, 4)).toBe(5);
    expect(geometricSeriesSum(0, 2, 2000)).toBe(0);
  });

  test('keeps the small increments of ratios close to one', () => {
    const ratio = 1 + 2 ** -33;
    expect(geometricSeriesSum(1, ratio, 3)).toBeCloseTo(1 + ratio + ratio ** 2, 13);
  });

  test('avoids overflowing intermediate powers', () => {
    expect(geometricSeriesSum(1e-200, 1e200, 2)).toBeCloseTo(1);
    expect(geometricSeriesSum(1e-220, 1e160, 4) / 1e260).toBeCloseTo(1, 12);
  });

  test.each([-1, 1.5, NaN, Infinity])('rejects invalid count %p', (n) => {
    expect(() => geometricSeriesSum(1, 2, n)).toThrow('n must be a non-negative integer');
  });
});

describe('isGeometricSequence', () => {
  test('checks a common ratio including fractional and alternating progressions', () => {
    expect(isGeometricSequence([3, 9])).toBe(true);
    expect(isGeometricSequence([4, 4, 4])).toBe(true);
    expect(isGeometricSequence([1, -2, 4, -8])).toBe(true);
    expect(isGeometricSequence([0.1, 0.01, 0.001, 0.0001])).toBe(true);
    expect(isGeometricSequence([1, 2, 4, 9])).toBe(false);
    expect(isGeometricSequence([1e-20, 2e-20, 5e-20])).toBe(false);
    expect(isGeometricSequence([1, 1e250, 1e250])).toBe(false);
  });

  test('handles zeros without dividing by zero', () => {
    expect(isGeometricSequence([0, 0, 0])).toBe(true);
    expect(isGeometricSequence([3, 0, 0])).toBe(true);
    expect(isGeometricSequence([0, 1])).toBe(false);
    expect(isGeometricSequence([3, 0, 1])).toBe(false);
  });

  test('requires at least two finite terms', () => {
    expect(isGeometricSequence([])).toBe(false);
    expect(isGeometricSequence([2])).toBe(false);
    expect(isGeometricSequence(new Array<number>(3))).toBe(false);
    const sparse = [0, 0];
    sparse.length = 3;
    expect(isGeometricSequence(sparse)).toBe(false);
    expect(isGeometricSequence([1, NaN])).toBe(false);
    expect(isGeometricSequence([1, 2, Infinity])).toBe(false);
  });
});
