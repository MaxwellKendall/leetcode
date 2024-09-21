import { findMin } from './index'; // Adjust the path as necessary

describe('findMin', () => {
  it.each([
    {
      array: [3, 4, 5, 1, 2],
      expected: 1,
      description: 'should return 1 for array [3, 4, 5, 1, 2]',
    },
    {
      array: [4, 5, 6, 7, 0, 1, 2],
      expected: 0,
      description: 'should return 0 for array [4, 5, 6, 7, 0, 1, 2]',
    },
    {
      array: [11, 13, 15, 17],
      expected: 11,
      description: 'should return 11 for array [11, 13, 15, 17]',
    },
    {
      array: [1, 2, 3, 4, 5],
      expected: 1,
      description: 'should return 1 for array [1, 2, 3, 4, 5]',
    },
    {
      array: [0, 1, 2, 3, 4],
      expected: 0,
      description: 'should return 0 for array [0, 1, 2, 3, 4]',
    },
    {
      array: [1],
      expected: 1,
      description: 'should return 1 for array [1]',
    },
    {
      array: [10],
      expected: 10,
      description: 'should return 10 for array [10]',
    },
    {
      array: [2, 1],
      expected: 1,
      description: 'should return 1 for array [2, 1]',
    },
    {
      array: [1, 2],
      expected: 1,
      description: 'should return 1 for array [1, 2]',
    },
    {
      array: [2, 2, 2, 0, 1],
      expected: 0,
      description: 'should return 0 for array [2, 2, 2, 0, 1]',
    },
    {
      array: [1, 1, 1, 1, 1],
      expected: 1,
      description: 'should return 1 for array [1, 1, 1, 1, 1]',
    },
    {
      array: [3, 1, 2],
      expected: 1,
      description: 'should return 1 for array [3, 1, 2]',
    },
  ])('$description', ({ array, expected }) => {
    const result = findMin(array);
    expect(result).toBe(expected);
  });
});
