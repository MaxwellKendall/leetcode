import { exist } from './index'; // Adjust the path as necessary

const tests = {
  'should return true for board and word "ABCCED"': {
    input: {
      board: [
        ['A', 'B', 'C', 'E'],
        ['S', 'F', 'C', 'S'],
        ['A', 'D', 'E', 'E'],
      ],
      word: 'ABCCED',
    },
    expected: true,
  },
  'should return true for board and word "SEE"': {
    input: {
      board: [
        ['A', 'B', 'C', 'E'],
        ['S', 'F', 'C', 'S'],
        ['A', 'D', 'E', 'E'],
      ],
      word: 'SEE',
    },
    expected: true,
  },
  'should return false for board and word "ABCB"': {
    input: {
      board: [
        ['A', 'B', 'C', 'E'],
        ['S', 'F', 'C', 'S'],
        ['A', 'D', 'E', 'E'],
      ],
      word: 'ABCB',
    },
    expected: false,
  },
  'should return false for empty board and word "A"': {
    input: {
      board: [],
      word: 'A',
    },
    expected: false,
  },
  'should return true for board [["A"]] and word "A"': {
    input: {
      board: [['A']],
      word: 'A',
    },
    expected: true,
  },
  'should return true for board [["AB"]] and word "BA"': {
    input: {
      board: [['AB']],
      word: 'BA',
    },
    expected: true,
  },
};

describe('exist', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const result = exist(input.board, input.word);
      expect(result).toBe(expected);
    });
  }
});
