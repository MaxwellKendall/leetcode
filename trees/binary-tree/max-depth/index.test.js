import { maxDepth } from './index';
import { createBinaryTree } from '../utils';

const testCases = {
  'should return the max depth of a binary tree': {
    input: [3, 9, 20, null, null, 15, 7],
    expected: 3,
  },
  'should handle an empty tree': {
    input: [],
    expected: 0,
  },
  'should handle a single node tree': {
    input: [1],
    expected: 1,
  },
  'should handle a tree with only left children': {
    input: [1, 2, null, 3],
    expected: 3,
  },
  //   'should handle a tree with only right children': {
  //     input: [1, null, 2, null, null, null, 3],
  //     expected: 3,
  //   },
};

Object.entries(testCases).forEach(([description, { input, expected }]) => {
  test(description, () => {
    const root = createBinaryTree(input);
    expect(maxDepth(root)).toBe(expected);
  });
});
