import { isSubtree } from './index';
import { createBinaryTree } from '../utils';

describe('isSubtree', () => {
  const testCases = [
    {
      description: 'should return true for two identical trees',
      input: {
        p: [1, 2, 3],
        q: [1, 2, 3],
      },
      expected: true,
    },
    {
      description: 'should return true for q being a subtree of p',
      input: {
        p: [3, 4, 5, 1, 2],
        q: [4, 1, 2],
      },
      expected: true,
    },
    {
      description: 'should return false for q not being a subtree of p',
      input: {
        p: [3, 4, 5, 1, 2, null, null, null, null, 0],
        q: [4, 1, 2],
      },
      expected: false,
    },
    {
      description: 'should return true for two empty trees',
      input: {
        p: [],
        q: [],
      },
      expected: true,
    },
    {
      description:
        'should return true for one empty tree and one non-empty tree',
      input: {
        p: [1],
        q: [],
      },
      expected: true,
    },
    {
      description:
        'should return true for q being a subtree of p with single node',
      input: {
        p: [1, 2, 3],
        q: [2],
      },
      expected: true,
    },
  ];

  testCases.forEach(({ description, input: { p, q }, expected }) => {
    test(description, () => {
      const treeP = createBinaryTree(p);
      const treeQ = createBinaryTree(q);
      expect(isSubtree(treeP, treeQ)).toBe(expected);
    });
  });
});
