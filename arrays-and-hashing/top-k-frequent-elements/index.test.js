import { topKFrequent } from './index'; // Adjust the path as necessary

describe('topKFrequent', () => {
  it.each([
    {
      nums: [1, 1, 1, 2, 2, 3],
      k: 2,
      expected: [1, 2],
      description: 'should return the top 2 frequent elements',
    },
    {
      nums: [1],
      k: 1,
      expected: [1],
      description: 'should handle edge case with a single element',
    },
    {
      nums: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      k: 3,
      expected: [1, 2, 3], // Any 3 elements since all have the same frequency
      description: 'should handle case with all unique elements',
    },
    {
      nums: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4],
      k: 1,
      expected: [4],
      description: 'should handle case with all elements the same',
    },
    {
      nums: [1, 2, 2, 3, 3, 3, 4, 4, 4, 4],
      k: 2,
      expected: [4, 3],
      description:
        'should return the top 2 frequent elements with different frequencies',
    },
    {
      nums: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
      k: 5,
      expected: [1, 2, 3, 4, 5],
      description:
        'should handle case where k equals the number of unique elements',
    },
  ])('$description', ({ nums, k, expected }) => {
    const result = topKFrequent(nums, k);
    expect(result).toEqual(expect.arrayContaining(expected));
    expect(result).toHaveLength(k);
  });
});
