import { search } from './index';

const testCases = {
  'Example 1: Input: nums = [-1,0,3,5,9,12], target = 9': {
    input: { nums: [-1, 0, 3, 5, 9, 12], target: 9 },
    expected: 4,
  },
  'Example 2: Input: nums = [-1,0,3,5,9,12], target = 2': {
    input: { nums: [-1, 0, 3, 5, 9, 12], target: 2 },
    expected: -1,
  },
  'Example 3: Input: nums = [5], target = 5': {
    input: { nums: [5], target: 5 },
    expected: 0,
  },
};

describe('search', () => {
  for (const [description, { input, expected }] of Object.entries(testCases)) {
    test(description, () => {
      expect(search(input.nums, input.target)).toBe(expected);
    });
  }
});
