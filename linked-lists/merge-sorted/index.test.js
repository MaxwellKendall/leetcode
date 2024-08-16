import { mergeTwoLists } from './index';
import { createLinkedList, linkedListToArray } from '../utils';

const testCases = {
  'Example 1: Input: [1, 2, 4], [1, 3, 4]': {
    l1: [1, 2, 4],
    l2: [1, 3, 4],
    expected: [1, 1, 2, 3, 4, 4],
  },
  'Example 2: Input: [], []': {
    l1: [],
    l2: [],
    expected: [],
  },
  'Example 3: Input: [], [0]': {
    l1: [],
    l2: [0],
    expected: [0],
  },
  'Example 4: Input: [2], [1]': {
    l1: [2],
    l2: [1],
    expected: [1, 2],
  },
  'Example 5: Input: [1, 3, 5], [2, 4, 6]': {
    l1: [1, 3, 5],
    l2: [2, 4, 6],
    expected: [1, 2, 3, 4, 5, 6],
  },
};

describe('mergeTwoLists', () => {
  for (const [description, { l1, l2, expected }] of Object.entries(testCases)) {
    test(description, () => {
      const list1 = createLinkedList(l1);
      const list2 = createLinkedList(l2);
      const result = mergeTwoLists(list1, list2);
      expect(linkedListToArray(result)).toEqual(expected);
    });
  }
});
