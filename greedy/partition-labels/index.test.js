import { partitionLabels } from './index'; // Adjust the path as necessary

const tests = {
  'should return [9, 7, 8] for input "ababcbacadefegdehijhklij"': {
    input: 'ababcbacadefegdehijhklij',
    expected: [9, 7, 8],
    only: false,
  },
  'should return [10] for input "eccbbbbdec"': {
    input: 'eccbbbbdec',
    expected: [10],
    only: false,
  },
  'should return [1, 1, 1, 1, 1, 1, 1, 1] for input "abcdefgh"': {
    input: 'abcdefgh',
    expected: [1, 1, 1, 1, 1, 1, 1, 1],
    only: false,
  },
  'should return [1] for input "a"': {
    input: 'a',
    expected: [1],
    only: false,
  },
  'should return [3, 1] for input "abac"': {
    input: 'abac',
    expected: [3, 1],
    only: false,
  },
};

describe('partitionLabels', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const result = partitionLabels(input);
      expect(result).toEqual(expected);
    });
  }
});
