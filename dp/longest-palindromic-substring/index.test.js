import { longestPalindrome } from './index'; // Adjust the path as necessary

const tests = {
  'should return "bab" or "aba" for input "babad"': {
    input: 'babad',
    expected: ['bab', 'aba'], // Either "bab" or "aba" is acceptable
  },
  'should return "bb" for input "cbbd"': {
    input: 'cbbd',
    expected: ['bb'],
  },
  'should return "a" for input "a"': {
    input: 'a',
    expected: ['a'],
  },
  'should return "a" or "b" for input "ab"': {
    input: 'ab',
    expected: ['a', 'b'], // Either "a" or "b" is acceptable
  },
  'should return "racecar" for input "racecar"': {
    input: 'racecar',
    expected: ['racecar'],
  },
  'should return "anana" for input "bananas"': {
    input: 'bananas',
    expected: ['anana'],
  },
};

describe('longestPalindrome', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const result = longestPalindrome(input);
      expect(expected).toContain(result); // Check if the result is one of the expected values
    });
  }
});
