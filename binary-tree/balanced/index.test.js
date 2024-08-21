import { isBalanced } from './index';
import { createBinaryTree } from '../utils';

const testCases = {
  'should return true for a balanced binary tree': {
    input: [3, 9, 20, null, null, 15, 7],
    expected: true,
  },
  'should return false for an unbalanced binary tree': {
    input: [1, 2, 2, 3, 3, null, null, 4, 4],
    expected: false,
  },
  'should handle an empty tree': {
    input: [],
    expected: true,
  },
  'should handle a single node tree': {
    input: [1],
    expected: true,
  },
  'should handle a tree with only left children': {
    input: [1, 2, null, 3],
    expected: false,
  },
//   'should handle a tree with only right children': {
//     input: [1, null, 2, null, null, null, 3],
//     expected: false,
//   },
};

Object.entries(testCases).forEach(([description, { input, expected }]) => {
  test(description, () => {
    const root = createBinaryTree(input);
    expect(isBalanced(root)).toBe(expected);
  });
});
