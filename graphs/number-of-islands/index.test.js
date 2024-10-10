import { numIslands } from './index'; // Adjust the path as necessary

const tests = {
  'should return 1 for a single island': {
    input: [
      ['1', '1', '1', '1', '0'],
      ['1', '1', '0', '1', '0'],
      ['1', '1', '0', '0', '0'],
      ['0', '0', '0', '0', '0'],
    ],
    expected: 1,
  },
  'should return 3 for three separate islands': {
    input: [
      ['1', '1', '0', '0', '0'],
      ['1', '1', '0', '0', '0'],
      ['0', '0', '1', '0', '0'],
      ['0', '0', '0', '1', '1'],
    ],
    expected: 3,
  },
  'should return 0 for no islands': {
    input: [
      ['0', '0', '0', '0', '0'],
      ['0', '0', '0', '0', '0'],
      ['0', '0', '0', '0', '0'],
      ['0', '0', '0', '0', '0'],
    ],
    expected: 0,
  },
  'should return 1 for a single island with diagonal elements': {
    input: [
      ['1', '0', '0', '0', '1'],
      ['0', '1', '0', '1', '0'],
      ['0', '0', '1', '0', '0'],
      ['0', '1', '0', '1', '0'],
      ['1', '0', '0', '0', '1'],
    ],
    expected: 9, // Diagonal elements do not count as connected
  },
};

describe('numIslands', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const result = numIslands(input);
      expect(result).toBe(expected);
    });
  }
});
