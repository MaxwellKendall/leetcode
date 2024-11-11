import { insert } from './index'; // Adjust the path as necessary

const tests = {
  'should return [[1, 5], [6, 9]] for intervals [[1, 3], [6, 9]] and newInterval [2, 5]':
    {
      input: {
        intervals: [
          [1, 3],
          [6, 9],
        ],
        newInterval: [2, 5],
      },
      expected: [
        [1, 5],
        [6, 9],
      ],
      only: false,
    },
  'should return [[1, 2], [3, 10], [12, 16]] for intervals [[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]] and newInterval [4, 8]':
    {
      input: {
        intervals: [
          [1, 2],
          [3, 5],
          [6, 7],
          [8, 10],
          [12, 16],
        ],
        newInterval: [4, 8],
      },
      expected: [
        [1, 2],
        [3, 10],
        [12, 16],
      ],
      only: false,
    },
  'should return [[1, 2], [3, 5]] for intervals [[1, 2], [3, 5]] and newInterval [6, 7]':
    {
      input: {
        intervals: [
          [1, 2],
          [3, 5],
        ],
        newInterval: [6, 7],
      },
      expected: [
        [1, 2],
        [3, 5],
        [6, 7],
      ],
      only: false,
    },
  'should return [[0, 5]] for intervals [[1, 5]] and newInterval [0, 3]': {
    input: { intervals: [[1, 5]], newInterval: [0, 3] },
    expected: [[0, 5]],
    only: false,
  },
  'should return [[1, 5]] for intervals [[1, 5]] and newInterval [2, 3]': {
    input: { intervals: [[1, 5]], newInterval: [2, 3] },
    expected: [[1, 5]],
    only: false,
  },
};

describe('insert', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const { intervals, newInterval } = input;
      const result = insert(intervals, newInterval);
      expect(result).toEqual(expected);
    });
  }
});
