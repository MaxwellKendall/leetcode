import { rightSideView } from './index'; // Adjust the path as necessary
import { createBinaryTree } from '../utils'; // Adjust the path as necessary

const tests = {
  'should return [1, 3, 4] for tree [1, 2, 3, null, 5, null, 4]': {
    input: [1, 2, 3, null, 5, null, 4],
    expected: [1, 3, 4],
  },
  'should return [1, 3, 6] for tree [1, 2, 3, 4, 5, null, 6]': {
    input: [1, 2, 3, 4, 5, null, 6],
    expected: [1, 3, 6],
  },
  'should return [1, 2] for tree [1, 2]': {
    input: [1, 2],
    expected: [1, 2],
  },
  'should return [1] for tree [1]': {
    input: [1],
    expected: [1],
  },
  'should return [] for an empty tree': {
    input: [],
    expected: [],
  },
};

describe('rightSideView', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const tree = createBinaryTree(input);
      const result = rightSideView(tree);
      expect(result).toEqual(expected);
    });
  }
});
