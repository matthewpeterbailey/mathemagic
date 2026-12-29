import { geometricNthTerm } from './geometricNthTerm';

/**
 * Returns the sum of the first n terms of a geometric sequence.
 * @param firstTerm The initial term.
 * @param ratio The factor between successive terms.
 * @param n The number of terms. An empty series sums to zero.
 */
export const geometricSeriesSum = (firstTerm: number, ratio: number, n: number): number => {
  if (!Number.isSafeInteger(n) || n < 0) {
    throw new Error('n must be a non-negative integer');
  }
  if (n === 0 || firstTerm === 0) return 0;
  if (n === 1) return firstTerm;
  if (ratio === 1) return firstTerm * n;

  // Sum two equal-length blocks instead of subtracting nearly equal powers
  // when the ratio is close to 1. The second block is shifted by half terms.
  const half = Math.floor(n / 2);
  const block = geometricSeriesSum(firstTerm, ratio, half);
  const evenSum = block + geometricNthTerm(block, ratio, half + 1);
  return n % 2 === 0 ? evenSum : firstTerm + ratio * evenSum;
};
