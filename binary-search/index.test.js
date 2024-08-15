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
  // Additional test cases can be added here
};

describe('search', () => {
  for (const [description, { input, expected }] of Object.entries(testCases)) {
    test(description, () => {
      expect(search(input.nums, input.target)).toBe(expected);
    });
  }
});
