import { singleNumber } from './index'; // Adjust the path as necessary

describe('singleNumber', () => {
  const testCases = [
    {
      input: [2, 2, 1],
      expected: 1,
      description: 'Example 1: Single number is 1',
    },
    {
      input: [4, 1, 2, 1, 2],
      expected: 4,
      description: 'Example 2: Single number is 4',
    },
    { input: [1], expected: 1, description: 'Edge case: Single element array' },
    { input: [0, 1, 0], expected: 1, description: 'Single number is 1' },
    { input: [2, 3, 2, 4, 4], expected: 3, description: 'Single number is 3' },
    {
      input: [17, 12, 5, 12, 5],
      expected: 17,
      description: 'Single number is 17',
    },
    {
      input: [10, 10, 20, 30, 30],
      expected: 20,
      description: 'Single number is 20',
    },
  ];

  testCases.forEach(({ input, expected, description }) => {
    test(description, () => {
      expect(singleNumber(input)).toBe(expected);
    });
  });
});
