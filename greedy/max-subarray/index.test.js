import { maxSubArray } from './index'; // Adjust the path as necessary

const tests = {
  'should return 6 for input [-2, 1, -3, 4, -1, 2, 1, -5, 4]': {
    input: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
    expected: 6,
    only: true,
  },
  'should return 1 for input [1]': {
    input: [1],
    expected: 1,
    only: false,
  },
  'should return 23 for input [5, 4, -1, 7, 8]': {
    input: [5, 4, -1, 7, 8],
    expected: 23,
    only: false,
  },
  'should return 0 for input [-2, -1]': {
    input: [-2, -1],
    expected: -1,
    only: false,
  },
  'should return 0 for input []': {
    input: [],
    expected: 0,
    only: false,
  },
};

describe('maxSubArray', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const result = maxSubArray(input);
      expect(result).toBe(expected);
    });
  }
});
