import { threeSum } from './index'; // Adjust the path as necessary

describe('threeSum', () => {
  it.each([
    {
      nums: [-1, 0, 1, 2, -1, -4],
      expected: [
        [-1, -1, 2],
        [-1, 0, 1],
      ],
      description:
        'should return all unique triplets that sum up to zero for [-1, 0, 1, 2, -1, -4]',
    },
    {
      nums: [],
      expected: [],
      description: 'should handle edge case with an empty array',
    },
    {
      nums: [1, 2, -2, -1],
      expected: [],
      description: 'should ignore duplicates',
    },
    {
      nums: [0],
      expected: [],
      description: 'should handle edge case with a single element',
    },
    {
      nums: [0, 0, 0],
      expected: [[0, 0, 0]],
      description: 'should handle edge case with all zeros',
    },
    {
      nums: [-2, 0, 1, 1, 2],
      expected: [
        [-2, 0, 2],
        [-2, 1, 1],
      ],
      description:
        'should return all unique triplets that sum up to zero for [-2, 0, 1, 1, 2]',
    },
    {
      nums: [-1, 0, 1, 2, -1, -4, -2, -3, 3, 0, 4],
      expected: [
        [-4, 0, 4],
        [-4, 1, 3],
        [-3, -1, 4],
        [-3, 0, 3],
        [-3, 1, 2],
        [-2, -1, 3],
        [-2, 0, 2],
        [-1, -1, 2],
        [-1, 0, 1],
      ],
      description:
        'should return all unique triplets that sum up to zero for a larger array',
    },
  ])('$description', ({ nums, expected }) => {
    const result = threeSum(nums);
    // Sort the arrays for comparison
    const sortedResult = result.map((triplet) => triplet.sort((a, b) => a - b));
    const sortedExpected = expected.map((triplet) =>
      triplet.sort((a, b) => a - b)
    );
    expect(sortedResult).toEqual(expect.arrayContaining(sortedExpected));
  });
});
