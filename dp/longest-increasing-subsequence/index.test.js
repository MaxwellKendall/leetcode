import { longestAscendingSubsequence } from './index'; // Adjust the path as necessary

const tests = {
  'should return 4 for input [10, 9, 2, 5, 3, 7, 101, 18]': {
    input: [10, 9, 2, 5, 3, 7, 101, 18],
    expected: 4,
    only: false,
  },
  'should return 4 for input [0, 1, 0, 3, 2, 3]': {
    input: [0, 1, 0, 3, 2, 3],
    expected: 4,
    only: false,
  },
  'should return 1 for input [7, 7, 7, 7, 7, 7, 7]': {
    input: [7, 7, 7, 7, 7, 7, 7],
    expected: 1,
    only: false,
  },
  'should return 6 for input [1, 3, 6, 7, 9, 4, 10, 5, 6]': {
    input: [1, 3, 6, 7, 9, 4, 10, 5, 6],
    expected: 6,
    only: false,
  },
  'should return 1 for input [10]': {
    input: [10],
    expected: 1,
    only: false,
  },
};

describe('longestAscendingSubsequence', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const result = longestAscendingSubsequence(input);
      expect(result).toBe(expected);
    });
  }
});
