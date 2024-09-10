import { characterReplacement } from './index'; // Adjust the path as necessary

describe('characterReplacement', () => {
  it.each([
    {
      s: 'ABAB',
      k: 2,
      expected: 4,
      description:
        'should return the length of the longest substring after 2 replacements for "ABAB"',
    },
    {
      s: 'AABABBA',
      k: 1,
      expected: 4,
      description:
        'should return the length of the longest substring after 1 replacement for "AABABBA"',
    },
    {
      s: 'AAAA',
      k: 2,
      expected: 4,
      description: 'should handle case with all identical characters',
    },
    {
      s: 'ABCDE',
      k: 1,
      expected: 2,
      description: 'should handle case with no repeating characters',
    },
    {
      s: '',
      k: 2,
      expected: 0,
      description: 'should handle edge case with an empty string',
    },
    {
      s: 'A',
      k: 0,
      expected: 1,
      description:
        'should handle edge case with a single character and no replacements',
    },
    {
      s: 'ABBB',
      k: 2,
      expected: 4,
      description:
        'should handle case with a mix of repeating and unique characters',
    },
  ])('$description', ({ s, k, expected }) => {
    const result = characterReplacement(s, k);
    expect(result).toBe(expected);
  });
});
