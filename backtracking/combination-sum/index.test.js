import { combinationSum } from './index'; // Adjust the path as necessary

const tests = {
  'should return [[2, 2, 3], [7]] for candidates [2, 3, 6, 7] and target 7': {
    input: { candidates: [2, 3, 6, 7], target: 7 },
    expected: [[2, 2, 3], [7]],
  },
  'should return [[2, 2, 2, 2], [2, 3, 3], [3, 5]] for candidates [2, 3, 5] and target 8':
    {
      input: { candidates: [2, 3, 5], target: 8 },
      expected: [
        [2, 2, 2, 2],
        [2, 3, 3],
        [3, 5],
      ],
    },
  'should return [] for candidates [2] and target 1': {
    input: { candidates: [2], target: 1 },
    expected: [],
  },
  'should return [[1]] for candidates [1] and target 1': {
    input: { candidates: [1], target: 1 },
    expected: [[1]],
  },
  'should return [[1, 1]] for candidates [1] and target 2': {
    input: { candidates: [1], target: 2 },
    expected: [[1, 1]],
  },
};

describe('combinationSum', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const result = combinationSum(input.candidates, input.target);
      expect(result).toEqual(expect.arrayContaining(expected));
      expect(result.length).toBe(expected.length);
    });
  }
});
