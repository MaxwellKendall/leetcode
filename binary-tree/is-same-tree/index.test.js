import { isSameTree } from './index';
import { createBinaryTree } from '../utils';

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
    description: 'should return false for two different trees',
    input: {
      p: [1, 2],
      q: [1, null, 2],
    },
    expected: false,
  },
  {
    description: 'should return false for trees with different structures',
    input: {
      p: [1, 2, 1],
      q: [1, 1, 2],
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
      'should return false for one empty tree and one non-empty tree',
    input: {
      p: [1],
      q: [],
    },
    expected: false,
  },
];

testCases.forEach(({ description, input: { p, q }, expected }) => {
  test(description, () => {
    const treeP = createBinaryTree(p);
    const treeQ = createBinaryTree(q);
    expect(isSameTree(treeP, treeQ)).toBe(expected);
  });
});
