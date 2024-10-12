import { orangesRotting } from './index'; // Adjust the path as necessary

const tests = {
  'should return 4 for a grid with multiple rotting processes': {
    input: [
      [2, 1, 1],
      [1, 1, 0],
      [0, 1, 1],
    ],
    expected: 4,
  },
  'should return -1 for a grid with isolated fresh oranges': {
    input: [
      [2, 1, 1],
      [0, 1, 1],
      [1, 0, 1],
    ],
    expected: -1,
  },
  'should return 0 for a grid with no fresh oranges': {
    input: [[0, 2]],
    expected: 0,
  },
  'should return 0 for an empty grid': {
    input: [],
    expected: 0,
  },
  'should return 1 for a grid with one fresh orange next to a rotten one': {
    input: [
      [2, 1],
      [1, 1],
    ],
    expected: 2,
  },
};

describe('orangesRotting', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const result = orangesRotting(input);
      expect(result).toBe(expected);
    });
  }
});
