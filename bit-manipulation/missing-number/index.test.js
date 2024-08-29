import { missingNumber } from './index'; // Adjust the path as necessary

describe('missingNumber', () => {
  const testCases = [
    {
      input: [3, 0, 1],
      expected: 2,
      description: 'Example 1: Missing number is 2',
    },
    {
      input: [0, 1],
      expected: 2,
      description: 'Example 2: Missing number is 2',
    },
    {
      input: [9, 6, 4, 2, 3, 5, 7, 0, 1],
      expected: 8,
      description: 'Example 3: Missing number is 8',
    },
    {
      input: [0],
      expected: 1,
      description: 'Edge case: Single element array, missing number is 1',
    },
    {
      input: [1],
      expected: 0,
      description: 'Edge case: Single element array, missing number is 0',
    },
    { input: [0, 2, 3], expected: 1, description: 'Missing number is 1' },
    { input: [1, 2, 3], expected: 0, description: 'Missing number is 0' },
  ];

  testCases.forEach(({ input, expected, description }) => {
    test(description, () => {
      expect(missingNumber(input)).toBe(expected);
    });
  });
});
