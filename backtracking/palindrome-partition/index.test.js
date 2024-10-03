import { palindromePartition } from './index'; // Adjust the path as necessary

const tests = {
  'should return [["a","a","b"],["aa","b"]] for input "aab"': {
    input: 'aab',
    expected: [
      ['a', 'a', 'b'],
      ['aa', 'b'],
    ],
  },
//   'should return [["a"]] for input "a"': {
//     input: 'a',
//     expected: [['a']],
//   },
//   'should return [["a","b","a"],["aba"]] for input "aba"': {
//     input: 'aba',
//     expected: [['a', 'b', 'a'], ['aba']],
//   },
//   'should return [["a","a","a"],["a","aa"],["aa","a"],["aaa"]] for input "aaa"':
//     {
//       input: 'aaa',
//       expected: [['a', 'a', 'a'], ['a', 'aa'], ['aa', 'a'], ['aaa']],
//     },
//   'should return [["a","b","c"]] for input "abc"': {
//     input: 'abc',
//     expected: [['a', 'b', 'c']],
//   },
};

describe('palindromePartition', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const result = palindromePartition(input);
      expect(result).toEqual(expect.arrayContaining(expected));
      expect(result.length).toBe(expected.length);
    });
  }
});
