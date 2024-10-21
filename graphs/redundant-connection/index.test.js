import { findRedundantConnection } from './index'; // Adjust the path as necessary

const tests = {
  'should return [2, 3] for edges [[1, 2], [1, 3], [2, 3]]': {
    input: [
      [1, 2],
      [1, 3],
      [2, 3],
    ],
    expected: [2, 3],
  },
  'should return [1, 4] for edges [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]': {
    input: [
      [1, 2],
      [2, 3],
      [3, 4],
      [1, 4],
      [1, 5],
    ],
    expected: [1, 4],
  },
  'should return [2, 3] for edges [[1, 2], [2, 3], [3, 4], [4, 5], [2, 3]]': {
    input: [
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [2, 3],
    ],
    expected: [2, 3],
  },
  'should return [1, 3] for edges [[1, 2], [1, 3], [2, 3], [3, 4]]': {
    input: [
      [1, 2],
      [1, 3],
      [2, 3],
      [3, 4],
    ],
    expected: [2, 3],
  },
  'should return [3, 4] for edges [[1, 2], [2, 3], [3, 4], [4, 5], [3, 4]]': {
    input: [
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [3, 4],
    ],
    expected: [3, 4],
  },
};

describe('findRedundantConnection', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const result = findRedundantConnection(input);
      expect(result).toEqual(expected);
    });
  }
});
