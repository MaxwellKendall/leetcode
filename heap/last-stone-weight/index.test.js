import { lastStoneWeight } from './index'; // Adjust the path as necessary

describe('lastStoneWeight', () => {
  it.each([
    {
      stones: [2, 3, 6, 2, 4],
      expected: 1,
      description:
        'should return the weight of the last stone when there are multiple stones',
    },
    {
      stones: [1, 1],
      expected: 0,
      description: 'should return 0 when all stones are destroyed',
    },
    {
      stones: [2, 2, 2, 2],
      expected: 0,
      description: 'should return 0 when all stones are destroyed',
    },
    {
      stones: [3],
      expected: 3,
      description:
        'should return the weight of the single stone when there is only one stone',
    },
    {
      stones: [],
      expected: 0,
      description: 'should handle edge case with no stones',
    },
    {
      stones: [10, 4],
      expected: 6,
      description:
        'should handle edge case with two stones of different weights',
    },
    {
      stones: [1000, 2000, 3000, 4000, 5000],
      expected: 1000,
      description: 'should handle edge case with large numbers',
    },
  ])('$description', ({ stones, expected }) => {
    expect(lastStoneWeight(stones)).toBe(expected);
  });
});
