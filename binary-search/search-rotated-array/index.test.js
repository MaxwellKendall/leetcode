import { search } from './index';

describe('search', () => {
  const testCases = [
    // {
    //     description: 'target is in the rotated array',
    //     input: { nums: [4, 5, 6, 7, 0, 1, 2], target: 0 },
    //     expected: 4,
    // },
    // {
    //     description: 'target is not in the rotated array',
    //     input: { nums: [4, 5, 6, 7, 0, 1, 2], target: 3 },
    //     expected: -1,
    // },
    // {
    //     description: 'target is the first element',
    //     input: { nums: [4, 5, 6, 7, 0, 1, 2], target: 4 },
    //     expected: 0,
    // },
    // {
    //     description: 'target is the last element',
    //     input: { nums: [4, 5, 6, 7, 0, 1, 2], target: 2 },
    //     expected: 6,
    // },
    // {
    //     description: 'array is not rotated and target is present',
    //     input: { nums: [1, 2, 3, 4, 5, 6, 7], target: 5 },
    //     expected: 4,
    // },
    // {
    //     description: 'array is not rotated and target is not present',
    //     input: { nums: [1, 2, 3, 4, 5, 6, 7], target: 8 },
    //     expected: -1,
    // },
    // {
    //     description: 'single element array, target is present',
    //     input: { nums: [1], target: 1 },
    //     expected: 0,
    // },
    // {
    //     description: 'single element array, target is not present',
    //     input: { nums: [1], target: 2 },
    //     expected: -1,
    // },
    {
      description: 'target is in the rotated array',
      input: { nums: [4, 5, 6, 7, 8, 1, 2, 3], target: 8 },
      expected: 4,
    },
  ];

  testCases.forEach(({ description, input, expected }) => {
    test(description, () => {
      const { nums, target } = input;
      expect(search(nums, target)).toBe(expected);
    });
  });
});
