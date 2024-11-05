import { jump } from './index'; // Adjust the path as necessary

const tests = {
  'should return 2 for input [2, 3, 1, 1, 4]': {
    input: [2, 3, 1, 1, 4],
    expected: 2,
    only: false,
  },
  'should return 2 for input [2, 3, 0, 1, 4]': {
    input: [2, 3, 0, 1, 4],
    expected: 2,
    only: false,
  },
  'should return 0 for input [0]': {
    input: [0],
    expected: 0,
    only: false,
  },
  'should return 1 for input [1, 2]': {
    input: [1, 2],
    expected: 1,
    only: false,
  },
  'should return 3 for input [1, 1, 1, 1]': {
    input: [1, 1, 1, 1],
    expected: 3,
    only: false,
  },
};

describe('jump', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const result = jump(input);
      expect(result).toBe(expected);
    });
  }
});
