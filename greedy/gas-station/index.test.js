import { canCompleteCircuit } from './index'; // Adjust the path as necessary

const tests = {
  'should return 3 for gas [1, 2, 3, 4, 5] and cost [3, 4, 5, 1, 2]': {
    input: { gas: [1, 2, 3, 4, 5], cost: [3, 4, 5, 1, 2] },
    expected: 3,
    only: false,
  },
  'should return -1 for gas [2, 3, 4] and cost [3, 4, 3]': {
    input: { gas: [2, 3, 4], cost: [3, 4, 3] },
    expected: -1,
    only: false,
  },
  'should return 0 for gas [1, 2, 3, 4, 5] and cost [1, 2, 3, 4, 5]': {
    input: { gas: [1, 2, 3, 4, 5], cost: [1, 2, 3, 4, 5] },
    expected: 0,
    only: false,
  },
  'should return 4 for gas [5, 1, 2, 3, 4] and cost [4, 4, 1, 5, 1]': {
    input: { gas: [5, 1, 2, 3, 4], cost: [4, 4, 1, 5, 1] },
    expected: 4,
    only: false,
  },
  'should return -1 for gas [1, 2, 3] and cost [3, 2, 1]': {
    input: { gas: [1, 2, 3], cost: [3, 2, 1] },
    expected: -1,
    only: false,
  },
};

describe('canCompleteCircuit', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const { gas, cost } = input;
      const result = canCompleteCircuit(gas, cost);
      expect(result).toBe(expected);
    });
  }
});
