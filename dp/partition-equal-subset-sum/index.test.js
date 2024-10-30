import { canPartition } from './index'; // Adjust the path as necessary

const tests = {
  'should return true for input [1, 5, 11, 5]': {
    input: [1, 5, 11, 5],
    expected: true,
    only: false,
  },
  'should return false for input [1, 2, 3, 5]': {
    input: [1, 2, 3, 5],
    expected: false,
    only: true,
  },
  'should return true for input [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 100]':
    {
      input: [
        1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
        1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
        1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
        1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
        1, 1, 1, 1, 100,
      ],
      expected: false,
      only: false,
    },
  'should return true for input [2, 2, 3, 5]': {
    input: [2, 2, 3, 5],
    expected: true,
    only: false,
  },
  'should return false for input [1, 2, 5]': {
    input: [1, 2, 5],
    expected: false,
    only: false,
  },
};

describe('canPartition', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const result = canPartition(input);
      expect(result).toBe(expected);
    });
  }
});
