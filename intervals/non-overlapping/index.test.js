import { eraseOverlapIntervals } from './index'; // Adjust the path as necessary

const tests = {
  'should return 1 for intervals [[1, 2], [2, 3], [3, 4], [1, 3]]': {
    input: [
      [1, 2],
      [2, 3],
      [3, 4],
      [1, 3],
    ],
    expected: 1,
    only: false,
  },
  'should return 2 for intervals [[1, 2], [1, 2], [1, 2]]': {
    input: [
      [1, 2],
      [1, 2],
      [1, 2],
    ],
    expected: 2,
    only: false,
  },
  'should return 0 for intervals [[1, 2], [2, 3]]': {
    input: [
      [1, 2],
      [2, 3],
    ],
    expected: 0,
    only: false,
  },
  'should return 0 for intervals [[1, 2]]': {
    input: [[1, 2]],
    expected: 0,
    only: false,
  },
  'should return 1 for intervals [[1, 2], [2, 3], [3, 4], [2, 3]]': {
    input: [
      [1, 2],
      [2, 3],
      [3, 4],
      [2, 3],
    ],
    expected: 1,
    only: false,
  },
};

describe('eraseOverlapIntervals', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const result = eraseOverlapIntervals(input);
      expect(result).toBe(expected);
    });
  }
});
