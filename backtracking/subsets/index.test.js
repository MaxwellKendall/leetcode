import { subsets } from './index'; // Adjust the path as necessary

const tests = {
  'should return all subsets for array [1, 2, 3]': {
    input: [1, 2, 3],
    expected: [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]],
  },
  'should return all subsets for array [0]': {
    input: [0],
    expected: [[], [0]],
  },
  'should return all subsets for an empty array': {
    input: [],
    expected: [[]],
  },
  'should return all subsets for array [1, 2]': {
    input: [1, 2],
    expected: [[], [1], [2], [1, 2]],
  },
};

describe('subsets', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const result = subsets(input);
      expect(result).toEqual(expect.arrayContaining(expected));
      expect(result.length).toBe(expected.length);
    });
  }
});
