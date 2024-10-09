import { WordDictionary } from './index'; // Adjust the path as necessary

const tests = {
  'should return true for s="apple" and p="ap.le"': {
    input: { s: 'apple', p: 'ap.le' },
    expected: true,
  },
  'should return false for s="aa" and p="a"': {
    input: { s: 'aa', p: 'a' },
    expected: false,
  },
  'should return true for s="cb" and p="?a"': {
    input: { s: 'cb', p: '?a' },
    expected: false,
  },
  'should return true for s="adceb" and p=".dc.b"': {
    input: { s: 'adceb', p: '.dc.b' },
    expected: true,
  },
  'should return false for s="acdcb" and p="a.c?b"': {
    input: { s: 'acdcb', p: 'a.c?b' },
    expected: false,
  },
  'should return true for s="aa" and p="a."': {
    input: { s: 'aa', p: '..' },
    expected: true,
  },
  'should return false for s="a" and p=""': {
    input: { s: 'a', p: '' },
    expected: false,
  },
};

describe('wordDictionary', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const wordDictionary = new WordDictionary();
      wordDictionary.addWord(input.s);
      const result = wordDictionary.search(input.p);
      expect(result).toBe(expected);
    });
  }
});
