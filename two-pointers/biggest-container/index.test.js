import { maxArea } from './index'; // Adjust the path as necessary

describe('maxArea', () => {
  it.each([
    {
      height: [1, 8, 6, 2, 5, 4, 8, 3, 7],
      expected: 49,
      description:
        'should return the maximum area for [1, 8, 6, 2, 5, 4, 8, 3, 7]',
    },
    {
      height: [1, 1],
      expected: 1,
      description:
        'should handle edge case with two elements of the same height',
    },
    {
      height: [4, 3, 2, 1, 4],
      expected: 16,
      description: 'should handle case with heights forming a valley',
    },
    {
      height: [1, 2, 1],
      expected: 2,
      description: 'should handle case with three elements',
    },
    {
      height: [1, 2, 4, 3],
      expected: 4,
      description:
        'should handle case with increasing and then decreasing heights',
    },
    {
      height: [1, 3, 2, 5, 25, 24, 5],
      expected: 24,
      description: 'should handle case with a large peak in the middle',
    },
  ])('$description', ({ height, expected }) => {
    const result = maxArea(height);
    expect(result).toBe(expected);
  });
});
