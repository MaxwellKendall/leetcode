import { maxProfit } from './index';

describe('maxProfit', () => {
  const inputs = {
    'should return max profit': {
      expected: 5,
      input: [7, 1, 5, 3, 6, 4],
    },
    'should return zero when no profit can be made': {
      expected: 0,
      input: [7, 6, 4, 3, 1],
    },
  };
  Object.entries(inputs).forEach(([desc, { expected, input }]) => {
    test(desc, () => {
      expect(maxProfit(input)).toEqual(expected);
    });
  });
});
