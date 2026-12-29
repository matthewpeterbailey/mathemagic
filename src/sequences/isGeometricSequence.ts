/**
 * Checks whether at least two finite terms share a common ratio.
 * A sequence starting with zero must be zero throughout.
 * @param terms The terms in their original order.
 */
export const isGeometricSequence = (terms: readonly number[]): boolean => {
  if (terms.length < 2) return false;
  for (const term of terms) {
    if (!Number.isFinite(term)) return false;
  }
  if (terms[0] === 0) return terms.every((term) => term === 0);

  const ratio = terms[1] / terms[0];
  if (!Number.isFinite(ratio)) return false;
  for (let i = 2; i < terms.length; i++) {
    const expected = terms[i - 1] * ratio;
    // Allow rounding in both the division and multiplication without
    // treating distinct small terms as zero.
    const tolerance = 4 * Number.EPSILON * Math.max(Math.abs(expected), Math.abs(terms[i]));
    if (!Number.isFinite(expected) || Math.abs(terms[i] - expected) > tolerance) return false;
  }
  return true;
};
