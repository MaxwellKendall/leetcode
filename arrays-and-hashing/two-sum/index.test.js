import { twoSum } from './index'; // Adjust the path as necessary

describe('twoSum', () => {
  it.each([
    {
      nums: [2, 7, 11, 15],
      target: 9,
      expected: [1, 2],
      description: 'should return indices of the two numbers that add up to 9',
    },
    {
      nums: [2, 3, 4],
      target: 6,
      expected: [1, 3],
      description: 'should return indices of the two numbers that add up to 6',
    },
    {
      nums: [3, 3],
      target: 6,
      expected: [1, 2],
      description: 'should handle case with duplicate numbers',
    },
    {
      nums: [0, 0, 3, 4],
      target: 0,
      expected: [1, 2],
      description: 'should handle case with zeros',
    },
  ])('$description', ({ nums, target, expected }) => {
    const result = twoSum(nums, target);
    expect(result).toEqual(expect.arrayContaining(expected));
  });
});
