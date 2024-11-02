import { findTargetSumWays } from './index'; // Adjust the path as necessary

const tests = {
  'should return 5 for nums [1, 1, 1, 1, 1] and target 3': {
    input: { nums: [1, 1, 1, 1, 1], target: 3 },
    expected: 5,
    only: false,
  },
  'should return 1 for nums [1] and target 1': {
    input: { nums: [1], target: 1 },
    expected: 1,
    only: false,
  },
  'should return 0 for nums [1] and target 2': {
    input: { nums: [1], target: 2 },
    expected: 0,
    only: false,
  },
  'should return 2 for nums [1, 2, 1] and target 2': {
    input: { nums: [1, 2, 1], target: 2 },
    expected: 2,
    only: false,
  },
  'should return 3 for nums [1, 2, 3, 4, 5] and target 3': {
    input: { nums: [1, 2, 3, 4, 5], target: 3 },
    expected: 3,
    only: false,
  },
};

describe('findTargetSumWays', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const { nums, target } = input;
      const result = findTargetSumWays(nums, target);
      expect(result).toBe(expected);
    });
  }
});
