// index.test.js
import { diameterOfBinaryTree } from './index';
import { createBinaryTree } from '../utils';

const testCases = {
  'should return the diameter of a binary tree': {
    input: [1, 2, 3, 4, 5],
    expected: 3,
  },
  'should handle an empty tree': {
    input: [],
    expected: 0,
  },
  'should handle a single node tree': {
    input: [1],
    expected: 0,
  },
  'should handle a tree with only left children': {
    input: [1, 2, null, 3],
    expected: 2,
  },
  //   'should handle a tree with only right children': {
  //     input: [1, null, 2, null, null, null, 3],
  //     expected: 2,
  //   },
};

Object.entries(testCases).forEach(([description, { input, expected }]) => {
  test(description, () => {
    const root = createBinaryTree(input);
    expect(diameterOfBinaryTree(root)).toBe(expected);
  });
});
