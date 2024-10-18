import { solve } from './index'; // Adjust the path as necessary

const tests = {
  'should leave unsurrounded regions': {
    input: [
      ['X', 'X', 'X', 'X'],
      ['X', 'O', 'O', 'X'],
      ['X', 'X', 'O', 'X'],
      ['X', 'O', 'X', 'X'],
    ],
    expected: [
      ['X', 'X', 'X', 'X'],
      ['X', 'X', 'X', 'X'],
      ['X', 'X', 'X', 'X'],
      ['X', 'O', 'X', 'X'],
    ],
  },
  'should swap surrounded regions': {
    input: [
      ['X', 'X', 'X', 'X'],
      ['X', 'O', 'O', 'X'],
      ['X', 'O', 'O', 'X'],
      ['X', 'X', 'X', 'X'],
    ],
    expected: [
      ['X', 'X', 'X', 'X'],
      ['X', 'X', 'X', 'X'],
      ['X', 'X', 'X', 'X'],
      ['X', 'X', 'X', 'X'],
    ],
  },
  'should handle a board with all Xs': {
    input: [
      ['X', 'X', 'X', 'X'],
      ['X', 'X', 'X', 'X'],
      ['X', 'X', 'X', 'X'],
      ['X', 'X', 'X', 'X'],
    ],
    expected: [
      ['X', 'X', 'X', 'X'],
      ['X', 'X', 'X', 'X'],
      ['X', 'X', 'X', 'X'],
      ['X', 'X', 'X', 'X'],
    ],
  },
  'should handle a board with all Os': {
    input: [
      ['O', 'O', 'O', 'O'],
      ['O', 'O', 'O', 'O'],
      ['O', 'O', 'O', 'O'],
      ['O', 'O', 'O', 'O'],
    ],
    expected: [
      ['O', 'O', 'O', 'O'],
      ['O', 'O', 'O', 'O'],
      ['O', 'O', 'O', 'O'],
      ['O', 'O', 'O', 'O'],
    ],
  },
};

describe('solve', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      solve(input);
      expect(input).toEqual(expected);
    });
  }
});
