import { merge } from './index'; // Adjust the path as necessary

const tests = {
  'should return [[1, 6], [8, 10], [15, 18]] for intervals [[1, 3], [2, 6], [8, 10], [15, 18]]':
    {
      input: [
        [1, 3],
        [2, 6],
        [8, 10],
        [15, 18],
      ],
      expected: [
        [1, 6],
        [8, 10],
        [15, 18],
      ],
      only: false,
    },
  'should return [[1, 5]] for intervals [[1, 4], [4, 5]]': {
    input: [
      [1, 4],
      [4, 5],
    ],
    expected: [[1, 5]],
    only: false,
  },
  'should return [[1, 4], [5, 6]] for intervals [[1, 4], [5, 6]]': {
    input: [
      [1, 4],
      [5, 6],
    ],
    expected: [
      [1, 4],
      [5, 6],
    ],
    only: false,
  },
  'should return [[1, 10]] for intervals [[1, 10], [2, 6], [8, 10]]': {
    input: [
      [1, 10],
      [2, 6],
      [8, 10],
    ],
    expected: [[1, 10]],
    only: false,
  },
  'should return [[1, 3]] for intervals [[1, 3]]': {
    input: [[1, 3]],
    expected: [[1, 3]],
    only: false,
  },
};

describe('merge', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const result = merge(input);
      expect(result).toEqual(expected);
    });
  }
});
