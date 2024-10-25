import { coinChange } from './index'; // Adjust the path as necessary

const tests = {
  'greedy algorithm (use as many big coins as possible) is not correct': {
    input: { coins: [3, 4, 5], amount: 7 },
    expected: 2,
  },
};

describe('coinChange', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const { coins, amount } = input;
      const result = coinChange(coins, amount);
      expect(result).toBe(expected);
    });
  }
});
