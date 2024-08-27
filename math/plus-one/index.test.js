import { plusOne } from './index'; // Adjust the path as necessary

describe('plusOne', () => {
  const testCases = [
    {
      input: [1, 2, 3],
      expected: [1, 2, 4],
      description: 'Example 1: Incrementing [1, 2, 3]',
    },
    {
      input: [4, 3, 2, 1],
      expected: [4, 3, 2, 2],
      description: 'Example 2: Incrementing [4, 3, 2, 1]',
    },
    { input: [0], expected: [1], description: 'Edge case: Incrementing [0]' },
    {
      input: [9],
      expected: [1, 0],
      description: 'Edge case: Incrementing [9]',
    },
    {
      input: [9, 9],
      expected: [1, 0, 0],
      description: 'Edge case: Incrementing [9, 9]',
    },
    {
      input: [1, 9, 9],
      expected: [2, 0, 0],
      description: 'Incrementing [1, 9, 9]',
    },
    {
      input: [2, 9, 9],
      expected: [3, 0, 0],
      description: 'Incrementing [2, 9, 9]',
    },
  ];

  testCases.forEach(({ input, expected, description }) => {
    test(description, () => {
      expect(plusOne(input)).toEqual(expected);
    });
  });
});
