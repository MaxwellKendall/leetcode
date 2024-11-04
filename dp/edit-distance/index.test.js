import { minDistance } from './index'; // Adjust the path as necessary

const tests = {
  'should return 3 for word1="horse" and word2="ros"': {
    input: { word1: 'horse', word2: 'ros' },
    expected: 3,
    only: false,
  },
  'should return 5 for word1="intention" and word2="execution"': {
    input: { word1: 'intention', word2: 'execution' },
    expected: 5,
    only: false,
  },
  'should return 0 for word1="" and word2=""': {
    input: { word1: '', word2: '' },
    expected: 0,
    only: false,
  },
  'should return 4 for word1="abc" and word2=""': {
    input: { word1: 'abc', word2: '' },
    expected: 3,
    only: false,
  },
  'should return 3 for word1="" and word2="abc"': {
    input: { word1: '', word2: 'abc' },
    expected: 3,
    only: false,
  },
  'should return 1 for word1="a" and word2="b"': {
    input: { word1: 'a', word2: 'b' },
    expected: 1,
    only: false,
  },
};

describe('minDistance', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const { word1, word2 } = input;
      const result = minDistance(word1, word2);
      expect(result).toBe(expected);
    });
  }
});
