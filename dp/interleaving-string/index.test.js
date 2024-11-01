import { isInterleave } from './index'; // Adjust the path as necessary

const tests = {
  'should return true for s1="aabcc", s2="dbbca", s3="aadbbcbcac"': {
    input: { s1: 'aabcc', s2: 'dbbca', s3: 'aadbbcbcac' },
    expected: true,
    only: false,
  },
  'should return false for s1="aabcc", s2="dbbca", s3="aadbbbaccc"': {
    input: { s1: 'aabcc', s2: 'dbbca', s3: 'aadbbbaccc' },
    expected: false,
    only: false,
  },
  'should return true for s1="", s2="", s3=""': {
    input: { s1: '', s2: '', s3: '' },
    expected: true,
    only: false,
  },
  'should return true for s1="a", s2="", s3="a"': {
    input: { s1: 'a', s2: '', s3: 'a' },
    expected: true,
    only: false,
  },
  'should return false for s1="a", s2="b", s3="ab"': {
    input: { s1: 'a', s2: 'b', s3: 'ab' },
    expected: true,
    only: false,
  },
  'should return false for s1="a", s2="b", s3="ba"': {
    input: { s1: 'a', s2: 'b', s3: 'ba' },
    expected: true,
    only: false,
  },
};

describe('isInterleave', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const { s1, s2, s3 } = input;
      const result = isInterleave(s1, s2, s3);
      expect(result).toBe(expected);
    });
  }
});
