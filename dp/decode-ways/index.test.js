import { decode } from './index'; // Adjust the path as necessary

const tests = {
  'should return 2 for input "12"': {
    input: '1012',
    expected: 2,
  },
  'should return 3 for input "226"': {
    input: '226',
    expected: 3,
  },
  'should return 0 for input "0"': {
    input: '0',
    expected: 0,
  },
  'should return 0 for input "06"': {
    input: '06',
    expected: 0,
  },
  'should return 1 for input "10"': {
    input: '10',
    expected: 1,
  },
  'should return 1 for input "27"': {
    input: '27',
    expected: 1,
  },
  'should return 5 for input "11106"': {
    input: '11106',
    expected: 2,
  },
};

describe('decode', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const result = decode(input);
      expect(result).toBe(expected);
    });
  }
});
