import { maxAreaOfIsland } from './index'; // Adjust the path as necessary

const tests = {
  'should return 6 for a single large island': {
    input: [
      [0, 0, 1, 0, 0],
      [0, 1, 1, 1, 0],
      [0, 1, 1, 0, 0],
      [0, 0, 0, 0, 0],
    ],
    expected: 6,
  },
  'should return 1 for multiple small islands': {
    input: [
      [1, 0, 0, 0, 1],
      [0, 0, 0, 0, 0],
      [0, 0, 1, 0, 0],
      [0, 0, 0, 0, 1],
    ],
    expected: 1,
  },
  'should return 0 for no islands': {
    input: [
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ],
    expected: 0,
  },
  'should return 1 for a single cell island': {
    input: [
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 1, 0, 0],
      [0, 0, 0, 0, 0],
    ],
    expected: 1,
  },
};

describe('maxAreaOfIsland', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const result = maxAreaOfIsland(input);
      expect(result).toBe(expected);
    });
  }
});
