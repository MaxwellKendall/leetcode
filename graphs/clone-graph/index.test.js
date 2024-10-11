import { cloneGraph, _Node } from './index';
import { isEqual } from 'lodash';

const testCases = {
  'empty graph': {
    input: null,
    expected: null,
  },
  'single node': {
    input: new _Node(1),
    expected: new _Node(1),
  },
  'two connected nodes': {
    input: (() => {
      const node1 = new _Node(1);
      const node2 = new _Node(2);
      node1.neighbors = [node2];
      node2.neighbors = [node1];
      return node1;
    })(),
    expected: (() => {
      const node1 = new _Node(1);
      const node2 = new _Node(2);
      node1.neighbors = [node2];
      node2.neighbors = [node1];
      return node1;
    })(),
  },
  'cyclic graph': {
    input: (() => {
      const node1 = new _Node(1);
      const node2 = new _Node(2);
      const node3 = new _Node(3);
      node1.neighbors = [node2, node3];
      node2.neighbors = [node1, node3];
      node3.neighbors = [node1, node2];
      return node1;
    })(),
    expected: (() => {
      const node1 = new _Node(1);
      const node2 = new _Node(2);
      const node3 = new _Node(3);
      node1.neighbors = [node2, node3];
      node2.neighbors = [node1, node3];
      node3.neighbors = [node1, node2];
      return node1;
    })(),
  },
};

describe('Clone Graph', () => {
  Object.entries(testCases).forEach(([testName, { input, expected }]) => {
    it(testName, () => {
      const result = cloneGraph(input);
      console.log({ result, expected });
      expect(isEqual(result, expected)).toBe(true);

      // Additional check for deep cloning
      if (result) {
        expect(result).not.toBe(input);
      }
    });
  });
});
