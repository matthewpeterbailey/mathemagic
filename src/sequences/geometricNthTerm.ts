/**
 * Returns the n-th term of a geometric sequence.
 * @param firstTerm The term at position 1.
 * @param ratio The factor between successive terms.
 * @param n A positive integer position.
 */
export const geometricNthTerm = (firstTerm: number, ratio: number, n: number): number => {
  if (!Number.isSafeInteger(n) || n <= 0) {
    throw new Error('n must be a positive integer');
  }
  if (n === 1) return firstTerm;
  if (firstTerm === 0 || ratio === 0) return 0;

  const power = ratio ** (n - 1);
  // The scaled term can still be finite when the power alone is out of range.
  if (n > 2 && Number.isFinite(firstTerm) && (power === 0 || !Number.isFinite(power))) {
    const steps = Math.floor((n - 1) / 2);
    const middle = geometricNthTerm(firstTerm, ratio, steps + 1);
    return geometricNthTerm(middle, ratio, n - steps);
  }
  return firstTerm * power;
};
