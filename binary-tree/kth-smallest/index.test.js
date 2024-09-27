import { kthSmallest } from './index'; // Adjust the path as necessary
import { createBinaryTree } from '../utils'; // Adjust the path as necessary

const tests = {
  'should return 1 for tree [3, 1, 4, null, 2] and k=1': {
    input: { tree: [3, 1, 4, null, 2], k: 1 },
    expected: 1,
  },
  'should return 3 for tree [5, 3, 6, 2, 4, null, null, 1] and k=3': {
    input: { tree: [5, 3, 6, 2, 4, null, null, 1], k: 3 },
    expected: 3,
  },
  'should return 4 for tree [5, 3, 6, 2, 4, null, null, 1] and k=4': {
    input: { tree: [5, 3, 6, 2, 4, null, null, 1], k: 4 },
    expected: 4,
  },
  'should return 2 for tree [2, 1, 3] and k=2': {
    input: { tree: [2, 1, 3], k: 2 },
    expected: 2,
  },
  'should return 1 for tree [1] and k=1': {
    input: { tree: [1], k: 1 },
    expected: 1,
  },
};

describe('kthSmallest', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const tree = createBinaryTree(input.tree);
      const result = kthSmallest(tree, input.k);
      expect(result).toBe(expected);
    });
  }
});
