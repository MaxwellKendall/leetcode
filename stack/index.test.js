// index.test.js
import { isValid } from './index';

const testCases = {
  'Example 1: Input: s = "()"': { input: '()', expected: true },
  'Example 2: Input: s = "()[]{}"': { input: '()[]{}', expected: true },
  'Example 3: Input: s = "(]"': { input: '(]', expected: false },
  'Example 4: Input: s = "[': { input: '[', expected: false }
  // Additional test cases from the README.md can be added here
};

describe('isValid', () => {
  for (const [description, { input, expected }] of Object.entries(testCases)) {
    test(description, () => {
      expect(isValid(input)).toBe(expected);
    });
  }
});
