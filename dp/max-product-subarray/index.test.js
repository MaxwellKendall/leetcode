import { maxProduct } from './index'; // Adjust the path as necessary

const tests = {
  'requires currentMin': {
    input: [-2, -3, -4],
    expected: 24,
    only: false,
  },
  'should return 6 for input [2, 3, -2, 4]': {
    input: [2, 3, -2, 4],
    expected: 6,
    only: false,
  },
  'should return 6 for input [2, 3, -2, 4]': {
    input: [-3, -1, -1],
    expected: 3,
    only: false,
  },
  'should return 0 for input [-2, 0, -1]': {
    input: [-2, 0, -1],
    expected: 0,
    only: false,
  },
  'should return 24 for input [-2, 3, -4]': {
    input: [-2, 3, -4],
    expected: 24,
    only: false,
  },
  'should return 2 for input [0, 2]': {
    input: [0, 2],
    expected: 2,
    only: false,
  },
  'should return 12 for input [3, -1, 4]': {
    input: [3, -1, 4],
    expected: 4,
    only: false,
  },
  'should return 1 for input [1, 0, -1, 2, 3, -5, -2]': {
    input: [1, 0, -1, 2, 3, -5, -2],
    expected: 60,
    only: false,
  },
};

describe('maxProduct', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const result = maxProduct(input);
      expect(result).toBe(expected);
    });
  }
});
