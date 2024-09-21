import { longestConsecutive } from './index'; // Adjust the path as necessary

describe('longestConsecutive', () => {
  it.each([
    {
      nums: [100, 4, 200, 1, 3, 2],
      expected: 4,
      description:
        'should return the length of the longest consecutive sequence for [100, 4, 200, 1, 3, 2]',
    },
    {
      nums: [0, 3, 7, 2, 5, 8, 4, 6, 0, 1],
      expected: 9,
      description:
        'should return the length of the longest consecutive sequence for [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]',
    },
    {
      nums: [],
      expected: 0,
      description: 'should handle edge case with an empty array',
    },
    {
      nums: [1],
      expected: 1,
      description: 'should handle edge case with a single element',
    },
    {
      nums: [1, 2, 0, 1],
      expected: 3,
      description: 'should handle duplicates in the array',
    },
    {
      nums: [9, 1, 4, 7, 3, -1, 0, 5, 8, -1, 6],
      expected: 7,
      description: 'should handle negative numbers and mixed sequences',
    },
  ])('$description', ({ nums, expected }) => {
    const result = longestConsecutive(nums);
    expect(result).toBe(expected);
  });
});
