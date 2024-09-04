import { productExceptSelf } from './index'; // Adjust the path as necessary

describe('productExceptSelf', () => {
  it.each([
    {
      nums: [1, 2, 3, 4],
      expected: [24, 12, 8, 6],
      description:
        'should return the product of array except self for [1, 2, 3, 4]',
    },
    {
      nums: [0, 0],
      expected: [0, 0],
      description: 'should handle edge case with all zeros',
    },
    {
      nums: [1, 0],
      expected: [0, 1],
      description: 'should handle edge case with one zero',
    },
    {
      nums: [1, 2, 3, 4, 5],
      expected: [120, 60, 40, 30, 24],
      description:
        'should return the product of array except self for [1, 2, 3, 4, 5]',
    },
    {
      nums: [2, 3],
      expected: [3, 2],
      description: 'should handle a small array of two elements',
    },
  ])('$description', ({ nums, expected }) => {
    const result = productExceptSelf(nums);
    expect(result).toEqual(expected);
  });
});
