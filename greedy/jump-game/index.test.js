import { canJump } from './index'; // Adjust the path as necessary

const tests = {
  'should return true for input [2, 3, 1, 1, 4]': {
    input: [2, 3, 1, 1, 4],
    expected: true,
    only: false,
  },
  'should return false for input [3, 2, 1, 0, 4]': {
    input: [3, 2, 1, 0, 4],
    expected: false,
    only: false,
  },
  'should return true for input [0]': {
    input: [0],
    expected: true,
    only: false,
  },
  'should return true for input [2, 0, 0]': {
    input: [2, 0, 0],
    expected: true,
    only: false,
  },
  'should return false for input [1, 0, 1, 0]': {
    input: [1, 0, 1, 0],
    expected: false,
    only: false,
  },
};

describe('canJump', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const result = canJump(input);
      expect(result).toBe(expected);
    });
  }
});
