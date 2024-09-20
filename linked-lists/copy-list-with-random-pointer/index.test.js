import { createLinkedList, linkedListToArray } from '../utils';
import { copyRandomList } from './index';

const testCases = [
  {
    input: [
      [7, null],
      [13, 0],
      [11, 4],
      [10, 2],
      [1, 0],
    ],
    expected: [
      [7, null],
      [13, 0],
      [11, 4],
      [10, 2],
      [1, 0],
    ],
  },
  {
    input: [
      [1, 1],
      [2, 1],
    ],
    expected: [
      [1, 1],
      [2, 1],
    ],
  },
  {
    input: [
      [3, null],
      [3, 0],
      [3, null],
    ],
    expected: [
      [3, null],
      [3, 0],
      [3, null],
    ],
  },
  {
    input: [],
    expected: [],
  },
];

describe('copyRandomList', () => {
  testCases.forEach(({ input, expected }, index) => {
    test(`test case ${index + 1}`, () => {
      const head = createLinkedList(input);
      const result = copyRandomList(head);
      expect(linkedListToArray(result)).toEqual(expected);
    });
  });
});
