import { mergeTriplets } from './index'; // Adjust the path as necessary

const tests = {
  'should return true for triplets [[2,5,3],[1,8,4],[1,7,5]] and target [2,7,5]':
    {
      input: {
        triplets: [
          [2, 5, 3],
          [1, 8, 4],
          [1, 7, 5],
        ],
        target: [2, 7, 5],
      },
      expected: true,
      only: false,
    },
  'should return false for triplets [[3,4,5],[4,5,6]] and target [3,2,5]': {
    input: {
      triplets: [
        [3, 4, 5],
        [4, 5, 6],
      ],
      target: [3, 2, 5],
    },
    expected: false,
    only: false,
  },
  'should return true for triplets [[2,5,3],[2,8,4],[1,7,5]] and target [2,7,5]':
    {
      input: {
        triplets: [
          [2, 5, 3],
          [2, 8, 4],
          [1, 7, 5],
        ],
        target: [2, 7, 5],
      },
      expected: true,
      only: false,
    },
  'should return false for triplets [[1,3,4],[2,5,8]] and target [2,5,5]': {
    input: {
      triplets: [
        [1, 3, 4],
        [2, 5, 8],
      ],
      target: [2, 5, 5],
    },
    expected: false,
    only: false,
  },
  'should return true for triplets [[1,3,4],[2,5,8],[2,5,5]] and target [2,5,5]':
    {
      input: {
        triplets: [
          [1, 3, 4],
          [2, 5, 8],
          [2, 5, 5],
        ],
        target: [2, 5, 5],
      },
      expected: true,
      only: false,
    },
};

describe('mergeTriplets', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const { triplets, target } = input;
      const result = mergeTriplets(triplets, target);
      expect(result).toBe(expected);
    });
  }
});
