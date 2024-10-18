import { validTree } from './index'; // Adjust the path as necessary

const tests = {
  'should return true for a valid tree with 5 nodes': {
    input: {
      n: 5,
      edges: [
        [0, 1],
        [0, 2],
        [0, 3],
        [1, 4],
      ],
    },
    expected: true,
  },
  'should return false for a graph with a cycle': {
    input: {
      n: 5,
      edges: [
        [0, 1],
        [1, 2],
        [2, 3],
        [1, 3],
        [1, 4],
      ],
    },
    expected: false,
  },
  'should return false for a disconnected graph': {
    input: {
      n: 4,
      edges: [
        [0, 1],
        [2, 3],
      ],
    },
    expected: false,
  },
    'should return true for a single node with no edges': {
      input: { n: 1, edges: [] },
      expected: true,
    },
    'should return false for an empty graph with no nodes': {
      input: { n: 0, edges: [] },
      expected: false,
    },
};

describe('validTree', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const result = validTree(input.n, input.edges);
      expect(result).toBe(expected);
    });
  }
});
