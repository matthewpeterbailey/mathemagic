const validateInputs = (firstTerm: number, difference: number): void => {
  if (!Number.isFinite(firstTerm) || !Number.isFinite(difference)) {
    throw new Error('firstTerm and difference must be finite numbers');
  }
};

/**
 * Returns the term at position n in an arithmetic sequence, starting at n = 1.
 * @param firstTerm The first term.
 * @param difference The amount added at each step.
 * @param n A positive integer position.
 */
export const arithmeticNthTerm = (firstTerm: number, difference: number, n: number): number => {
  validateInputs(firstTerm, difference);
  if (!Number.isSafeInteger(n) || n < 1) {
    throw new Error('n must be a positive integer');
  }

  const offset = (n - 1) * difference;
  // The offset can overflow even when it cancels part of the first term.
  if (!Number.isFinite(offset)) {
    return 2 * (firstTerm / 2 + ((n - 1) / 2) * difference);
  }
  return firstTerm + offset;
};

/**
 * Returns the sum of the first n terms of an arithmetic sequence.
 * @param firstTerm The first term.
 * @param difference The amount added at each step.
 * @param n A non-negative integer count. An empty sum is zero.
 */
export const arithmeticSeriesSum = (firstTerm: number, difference: number, n: number): number => {
  validateInputs(firstTerm, difference);
  if (!Number.isSafeInteger(n) || n < 0) {
    throw new Error('n must be a non-negative integer');
  }

  if (n === 0) return 0;

  // Pair the first and last terms before halving so very small steps survive.
  const pairSum = 2 * firstTerm + (n - 1) * difference;
  if (Number.isFinite(pairSum)) {
    return (n / 2) * pairSum;
  }
  // Use the mean term instead if an intermediate value overflowed.
  return n * (firstTerm + ((n - 1) / 2) * difference);
};

/**
 * Checks whether at least two finite terms have a common difference.
 * @param terms The terms in sequence order.
 */
export const isArithmeticSequence = (terms: readonly number[]): boolean => {
  if (terms.length < 2 || !Number.isFinite(terms[0]) || !Number.isFinite(terms[1])) {
    return false;
  }

  const difference = terms[1] - terms[0];
  if (terms.length === 2) return true;
  if (!Number.isFinite(difference)) return false;

  const initialScale = Math.max(Math.abs(terms[0]), Math.abs(terms[1]));
  for (let i = 2; i < terms.length; i++) {
    if (!Number.isFinite(terms[i])) return false;
    const step = terms[i] - terms[i - 1];
    if (step === difference) continue;

    // Allow roundoff in decimal subtraction without masking unequal integer steps.
    if (Number.isInteger(step) && Number.isInteger(difference)) return false;
    const scale = Math.max(initialScale, Math.abs(terms[i - 1]), Math.abs(terms[i]));
    if (Math.abs(step - difference) > 2 * Number.EPSILON * scale) {
      return false;
    }
  }
  return true;
};
