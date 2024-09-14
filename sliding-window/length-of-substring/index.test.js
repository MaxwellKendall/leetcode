import { lengthOfLongestSubstring } from './index'; // Adjust the path as necessary

describe('lengthOfLongestSubstring', () => {
  it.each([
    {
      s: '',
      expected: 0,
      description: 'should return the 0 for empty string',
    },
    {
      s: 'abcabcbb',
      expected: 3,
      description:
        'should return the length of the longest substring without repeating characters for "abcabcbb"',
    },
    {
      s: 'bbbbb',
      expected: 1,
      description: 'should handle case with all identical characters',
    },
    {
      s: 'pwwkew',
      expected: 3,
      description:
        'should return the length of the longest substring without repeating characters for "pwwkew"',
    },
    {
      s: '',
      expected: 0,
      description: 'should handle edge case with an empty string',
    },
    {
      s: ' ',
      expected: 1,
      description: 'should handle edge case with a single space character',
    },
    {
      s: 'au',
      expected: 2,
      description: 'should handle case with two different characters',
    },
    {
      s: 'dvdf',
      expected: 3,
      description:
        'should handle case with repeating characters after a unique sequence',
    },
    {
      s: 'anviaj',
      expected: 5,
      description:
        'should handle case with a mix of repeating and unique characters',
    },
  ])('$description', ({ s, expected }) => {
    const result = lengthOfLongestSubstring(s);
    expect(result).toBe(expected);
  });
});
