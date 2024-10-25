import { measurePerformance } from '../../utils';

const memo = {
  1: 1,
  2: 2,
  3: 3,
};
const memoization = (n) => {
  if (memo[n]) return memo[n];
  memo[n] = memoization(n - 1) + memoization(n - 2);
  return memo[n];
};

// why does this work? It just feels like a trick
const usingPointers = (n) => {
  if (n <= 3) return n;

  let nMinusTwo = 2,
    nMinusOne = 3;
  for (let i = 4; i <= n; i++) {
    const sum = nMinusOne + nMinusTwo;
    nMinusTwo = nMinusOne;
    nMinusOne = sum;
  }
  return nMinusOne;
};

export const solution = measurePerformance(memoization);
