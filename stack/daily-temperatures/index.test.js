import { dailyTemperatures } from './index'; // Adjust the path as necessary

describe('dailyTemperatures', () => {
  it.each([
    {
      temps: [73, 74, 75, 71, 69, 72, 76, 73],
      expected: [1, 1, 4, 2, 1, 1, 0, 0],
      description:
        'should return the number of days until a warmer temperature for [73, 74, 75, 71, 69, 72, 76, 73]',
    },
    {
      temps: [30, 40, 50, 60],
      expected: [1, 1, 1, 0],
      description: 'should handle case with strictly increasing temperatures',
    },
    {
      temps: [30, 60, 90],
      expected: [1, 1, 0],
      description: 'should handle case with large gaps between temperatures',
    },
    {
      temps: [90, 80, 70, 60],
      expected: [0, 0, 0, 0],
      description: 'should handle case with strictly decreasing temperatures',
    },
    {
      temps: [30, 30, 30, 30],
      expected: [0, 0, 0, 0],
      description: 'should handle case with all identical temperatures',
    },
    {
      temps: [],
      expected: [],
      description: 'should handle edge case with an empty array',
    },
  ])('$description', ({ temps, expected }) => {
    const result = dailyTemperatures(temps);
    expect(result).toEqual(expected);
  });
});
