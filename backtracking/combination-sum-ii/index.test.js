import { combinationSum2 } from './index'; // Adjust the path as necessary

const tests = {
  'should return [[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]] for candidates [10, 1, 2, 7, 6, 1, 5] and target 8':
    {
      input: { candidates: [10, 1, 2, 7, 6, 1, 5], target: 8 },
      expected: [
        [1, 1, 6],
        [1, 2, 5],
        [1, 7],
        [2, 6],
      ],
    },
  'should return [[1, 2, 2], [5]] for candidates [2, 5, 2, 1, 2] and target 5':
    {
      input: { candidates: [2, 5, 2, 1, 2], target: 5 },
      expected: [[1, 2, 2], [5]],
    },
  'should return [] for candidates [2] and target 1': {
    input: { candidates: [2], target: 1 },
    expected: [],
  },
  'should return [[1]] for candidates [1] and target 1': {
    input: { candidates: [1], target: 1 },
    expected: [[1]],
  },
  'should return [[1, 1]] for candidates [1, 1] and target 2': {
    input: { candidates: [1, 1], target: 2 },
    expected: [[1, 1]],
  },
};

describe('combinationSum2', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const result = combinationSum2(input.candidates, input.target);
      expect(result).toEqual(expect.arrayContaining(expected));
      expect(result.length).toBe(expected.length);
    });
  }
});
