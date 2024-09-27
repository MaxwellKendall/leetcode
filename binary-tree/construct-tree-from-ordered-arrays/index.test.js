import { buildTree } from './index'; // Adjust the path as necessary
import { treeToArray } from '../utils'; // Adjust the path as necessary

const tests = {
  'should build tree [3, 9, 20, null, null, 15, 7] from preorder [3, 9, 20, 15, 7] and inorder [9, 3, 15, 20, 7]':
    {
      preorder: [3, 9, 20, 15, 7],
      inorder: [9, 3, 15, 20, 7],
      expected: [3, 9, 20, null, null, 15, 7],
    },
  'should build tree [1, 2] from preorder [1, 2] and inorder [2, 1]': {
    preorder: [1, 2],
    inorder: [2, 1],
    expected: [1, 2],
  },
  'should build tree [1, null, 2] from preorder [1, 2] and inorder [1, 2]': {
    preorder: [1, 2],
    inorder: [1, 2],
    expected: [1, null, 2],
  },
  'should build tree [1] from preorder [1] and inorder [1]': {
    preorder: [1],
    inorder: [1],
    expected: [1],
  },
  'should build an empty tree from empty preorder and inorder arrays': {
    preorder: [],
    inorder: [],
    expected: [],
  },
};

describe('buildTree', () => {
  for (const [description, { preorder, inorder, expected }] of Object.entries(
    tests
  )) {
    it(description, () => {
      const tree = buildTree(preorder, inorder);
      const result = treeToArray(tree);
      expect(result).toEqual(expected);
    });
  }
});
