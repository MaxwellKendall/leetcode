import { change } from './index'; // Adjust the path as necessary

const tests = {
  'should return 4 for amount 5 with coins [1, 2, 5]': {
    input: { amount: 5, coins: [1, 2, 5] },
    expected: 4,
    only: true,
  },
  'should return 0 for amount 3 with coins [2]': {
    input: { amount: 3, coins: [2] },
    expected: 0,
    only: false,
  },
  'should return 1 for amount 10 with coins []': {
    input: { amount: 10, coins: [] },
    expected: 0,
    only: false,
  },
  'should return 1 for amount 0 with coins [1, 2, 5]': {
    input: { amount: 0, coins: [1, 2, 5] },
    expected: 1,
    only: false,
  },
  'should return 1 for amount 1 with coins [1]': {
    input: { amount: 1, coins: [1] },
    expected: 1,
    only: false,
  },
  'should return 0 for amount 2 with coins []': {
    input: { amount: 2, coins: [] },
    expected: 0,
    only: false,
  },
};

describe('change', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const { amount, coins } = input;
      const result = change(amount, coins);
      expect(result).toBe(expected);
    });
  }
});
