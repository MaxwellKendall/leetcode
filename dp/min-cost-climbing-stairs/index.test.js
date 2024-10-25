import { minCostClimbingStairs } from './index'; // Adjust the path as necessary

describe('minCostClimbingStairs', () => {
  const testCases = [
    { input: [10, 15, 20], expected: 15 },
    { input: [1, 100, 1, 1, 1, 100, 1, 1, 100, 1], expected: 6 },
    { input: [0, 0, 0, 0], expected: 0 },
    { input: [1, 2, 2, 1], expected: 2 },
    { input: [10, 15], expected: 10 },
    { input: [1, 2, 3, 4, 5], expected: 6 },
    { input: [5, 10, 20, 15, 5], expected: 15 },
  ];

  testCases.forEach(({ input, expected }) => {
    test(`should return ${expected} for cost = [${input}]`, () => {
      expect(minCostClimbingStairs(input)).toBe(expected);
    });
  });
});
