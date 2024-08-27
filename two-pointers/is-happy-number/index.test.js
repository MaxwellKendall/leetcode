import { isHappyNumber } from './index'; // Adjust the path as necessary

describe('isHappyNumber', () => {
  const testCases = [
    {
      input: 19,
      expected: true,
      description: 'Example 1: 19 is a happy number',
    },
    {
      input: 2,
      expected: false,
      description: 'Example 2: 2 is not a happy number',
    },
    { input: 1, expected: true, description: 'Edge case: 1 is a happy number' },
    { input: 7, expected: true, description: '7 is a happy number' },
    { input: 20, expected: false, description: '20 is not a happy number' },
    { input: 100, expected: true, description: '100 is a happy number' },
    { input: 4, expected: false, description: '4 is not a happy number' },
  ];

  testCases.forEach(({ input, expected, description }) => {
    test(description, () => {
      expect(isHappyNumber(input)).toBe(expected);
    });
  });
});
