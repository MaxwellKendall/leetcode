import { maxProfit } from './index'; // Adjust the path as necessary

const tests = {
  'should return 3 for prices [1,2,3,0,2]': {
    input: [1, 2, 3, 0, 2],
    expected: 3,
    only: true,
  },
  'should return 0 for prices [7, 6, 4, 3, 1]': {
    input: [7, 6, 4, 3, 1],
    expected: 0,
    only: false,
  },
  'should return 0 for prices [1]': {
    input: [1],
    expected: 0,
    only: false,
  },
  'should return 0 for prices []': {
    input: [],
    expected: 0,
    only: false,
  },
  'should return 4 for prices [1, 2, 3, 4, 5]': {
    input: [1, 2, 3, 4, 5],
    expected: 4,
    only: false,
  },
  'should return 3 for prices [3, 2, 6, 5, 0, 3]': {
    input: [3, 2, 6, 5, 0, 3],
    expected: 4,
    only: false,
  },
};

describe('maxProfit', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const result = maxProfit(input);
      expect(result).toBe(expected);
    });
  }
});
