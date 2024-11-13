import { setZeroes } from './index'; // Adjust the path as necessary

const tests = {
  'should return [[1, 0, 1], [0, 0, 0], [1, 0, 1]] for input [[1, 1, 1], [1, 0, 1], [1, 1, 1]]':
    {
      input: [
        [1, 1, 1],
        [1, 0, 1],
        [1, 1, 1],
      ],
      expected: [
        [1, 0, 1],
        [0, 0, 0],
        [1, 0, 1],
      ],
      only: false,
    },
  'should return [[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]] for input [[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]]':
    {
      input: [
        [0, 1, 2, 0],
        [3, 4, 5, 2],
        [1, 3, 1, 5],
      ],
      expected: [
        [0, 0, 0, 0],
        [0, 4, 5, 0],
        [0, 3, 1, 0],
      ],
      only: false,
    },
  'should return [[1, 0], [0, 0]] for input [[1, 2], [3, 0]]': {
    input: [
      [1, 2],
      [3, 0],
    ],
    expected: [
      [1, 0],
      [0, 0],
    ],
    only: false,
  },
  'should return [[0, 0], [0, 1]] for input [[0, 1], [1, 1]]': {
    input: [
      [0, 1],
      [1, 1],
    ],
    expected: [
      [0, 0],
      [0, 1],
    ],
    only: false,
  },
  'should return [[1]] for input [[1]]': {
    input: [[1]],
    expected: [[1]],
    only: false,
  },
};

describe('setZeroes', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const matrix = input.map((row) => [...row]); // Create a deep copy of the input matrix
      setZeroes(matrix);
      expect(matrix).toEqual(expected);
    });
  }
});
