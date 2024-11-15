import { CountSquares } from './index'; // Adjust the path as necessary

const tests = {
  'should return 1': {
    add: [
      [1, 1],
      [2, 2],
      [1, 2],
    ],
    count: [2, 1],
    expected: 1,
    only: false,
  },
  'should return 0': {
    add: [
      [1, 1],
      [2, 2],
      [1, 2],
    ],
    count: [3, 3],
    expected: 0,
    only: false,
  },
  'should return 2': {
    add: [
      [1, 1],
      [2, 2],
      [1, 2],
      [2, 2],
    ],
    count: [2, 1],
    expected: 2,
    only: false,
  },
};

describe('countSquares', () => {
  for (const [description, { add, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const x = new CountSquares();
      for (const point of add) {
        x.add(point);
      }
      const result = x.count(test.count);
      expect(result).toBe(expected);
    });
  }
});
