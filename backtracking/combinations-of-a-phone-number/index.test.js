import { letterCombinations } from './index'; // Adjust the path as necessary

const tests = {
  'should return ["ad","ae","af","bd","be","bf","cd","ce","cf"] for input "23"':
    {
      input: '23',
      expected: ['ad', 'ae', 'af', 'bd', 'be', 'bf', 'cd', 'ce', 'cf'],
    },
  'should return [] for empty input': {
    input: '',
    expected: [],
  },
  'should return ["a","b","c"] for input "2"': {
    input: '2',
    expected: ['a', 'b', 'c'],
  },
  'should return ["p","q","r","s"] for input "7"': {
    input: '7',
    expected: ['p', 'q', 'r', 's'],
  },
  'should return ["w","x","y","z"] for input "9"': {
    input: '9',
    expected: ['w', 'x', 'y', 'z'],
  },
};

describe('letterCombinations', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const result = letterCombinations(input);
      expect(result).toEqual(expect.arrayContaining(expected));
      expect(result.length).toBe(expected.length);
    });
  }
});
