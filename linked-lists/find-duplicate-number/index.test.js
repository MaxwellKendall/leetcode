import { findDuplicate } from './index'; // Adjust the path as necessary

const tests = {
  'should return 2 for array [1, 3, 4, 2, 2]': {
    input: [1, 3, 4, 2, 2],
    expected: 2,
  },
  'should return 3 for array [3, 1, 3, 4, 2]': {
    input: [3, 1, 3, 4, 2],
    expected: 3,
  },
  'should return 1 for array [1, 1]': {
    input: [1, 1],
    expected: 1,
  },
  'should return 1 for array [1, 1, 2]': {
    input: [1, 1, 2],
    expected: 1,
  },
  'should return 2 for array [2, 2, 2, 2, 2]': {
    input: [2, 2, 2, 2, 2],
    expected: 2,
  },
};

describe('findDuplicate', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const result = findDuplicate(input);
      expect(result).toBe(expected);
    });
  }
});
