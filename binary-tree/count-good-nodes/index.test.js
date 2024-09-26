import { countGoodNodes } from './index'; // Adjust the path as necessary
import { createBinaryTree } from '../utils'; // Adjust the path as necessary

const tests = {
  'should return 4 for tree [3, 1, 4, 3, null, 1, 5]': {
    input: [3, 1, 4, 3, null, 1, 5],
    expected: 4,
  },
  'should return 3 for tree [3, 3, null, 4, 2]': {
    input: [3, 3, null, 4, 2],
    expected: 3,
  },
  'should return 1 for tree [1]': {
    input: [1],
    expected: 1,
  },
  'should return 0 for an empty tree': {
    input: [],
    expected: 0,
  },
};

describe('countGoodNodes', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const tree = createBinaryTree(input);
      const result = countGoodNodes(tree);
      expect(result).toBe(expected);
    });
  }
});
