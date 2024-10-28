import { wordBreak } from './index'; // Adjust the path as necessary

const tests = {
  'should return true for input "leetcode" with wordDict ["leet", "code"]': {
    input: ['leetcode', ['leet', 'code']],
    expected: true,
    only: false,
  },
  'should return true for input "applepenapple" with wordDict ["apple", "pen"]':
    {
      input: ['applepenapple', ['apple', 'pen']],
      expected: true,
      only: false,
    },
  'should return false for input "catsandog" with wordDict ["cats", "dog", "sand", "and", "cat"]':
    {
      input: ['catsandog', ['cats', 'dog', 'sand', 'and', 'cat']],
      expected: false,
      only: false,
    },
  'should return true for input "apple" with wordDict ["apple"]': {
    input: ['apple', ['apple']],
    expected: true,
    only: false,
  },
  'should return false for input "a" with wordDict []': {
    input: ['a', []],
    expected: false,
    only: false,
  },
  'should return true for input "cars" with wordDict ["car", "ca", "rs"]': {
    input: ['cars', ['car', 'ca', 'rs']],
    expected: true,
    only: false,
  },
};

describe('wordBreak', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const result = wordBreak(...input);
      expect(result).toBe(expected);
    });
  }
});
