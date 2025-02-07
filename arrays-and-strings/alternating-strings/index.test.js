import { mergeAlternately } from './index';

describe('mergeAlternately', () => {
  const testCases = [
    {
      name: 'equal length strings',
      input: {
        word1: 'abc',
        word2: 'xyz',
      },
      expected: 'axbycz',
    },
    {
      name: 'first word longer',
      input: {
        word1: 'abcd',
        word2: 'xy',
      },
      expected: 'axbycd',
    },
    {
      name: 'second word longer',
      input: {
        word1: 'ab',
        word2: 'xyz',
      },
      expected: 'axbyz',
    },
    {
      name: 'empty first word',
      input: {
        word1: '',
        word2: 'xyz',
      },
      expected: 'xyz',
    },
    {
      name: 'empty second word',
      input: {
        word1: 'abc',
        word2: '',
      },
      expected: 'abc',
    },
    {
      name: 'both empty words',
      input: {
        word1: '',
        word2: '',
      },
      expected: '',
    },
  ];

  testCases.forEach(({ name, input, expected }) => {
    test(name, () => {
      const result = mergeAlternately(input.word1, input.word2);
      expect(result).toBe(expected);
    });
  });
});
