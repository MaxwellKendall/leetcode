import { uniquePaths } from './index'; // Adjust the path as necessary

const tests = {
  'should return 28 for a 3x7 grid': {
    input: [3, 7],
    expected: 28,
    only: false,
  },
  'should return 3 for a 3x2 grid': {
    input: [3, 2],
    expected: 3,
    only: false,
  },
  'should return 1 for a 1x1 grid': {
    input: [1, 1],
    expected: 1,
    only: false,
  },
  'should return 6 for a 3x3 grid': {
    input: [3, 3],
    expected: 6,
    only: false,
  },
};

describe('uniquePaths', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const result = uniquePaths(...input);
      expect(result).toBe(expected);
    });
  }
});
