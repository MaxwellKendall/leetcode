import { reverseLinkedList } from './index';

// ListNode class definition
class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

// Helper function to create a linked list from an array
const createLinkedList = (arr) => {
  if (!arr.length) return null;
  let head = new ListNode(arr[0]);
  let current = head;
  for (let i = 1; i < arr.length; i++) {
    current.next = new ListNode(arr[i]);
    current = current.next;
  }
  return head;
};

// Helper function to convert a linked list to an array
const linkedListToArray = (head) => {
  const arr = [];
  let current = head;
  while (current) {
    arr.push(current.val);
    current = current.next;
  }
  return arr;
};

describe('reverseLinkedList', () => {
  test('Example 1: Input: [1, 2, 3, 4, 5]', () => {
    const input = createLinkedList([1, 2, 3, 4, 5]);
    const expected = [5, 4, 3, 2, 1];
    const result = reverseLinkedList(input);
    expect(linkedListToArray(result)).toEqual(expected);
  });

  test('Example 2: Input: [1, 2]', () => {
    const input = createLinkedList([1, 2]);
    const expected = [2, 1];
    const result = reverseLinkedList(input);
    expect(linkedListToArray(result)).toEqual(expected);
  });

  test('Example 3: Input: []', () => {
    const input = createLinkedList([]);
    const expected = [];
    const result = reverseLinkedList(input);
    expect(linkedListToArray(result)).toEqual(expected);
  });

  test('Example 4: Input: [1]', () => {
    const input = createLinkedList([1]);
    const expected = [1];
    const result = reverseLinkedList(input);
    expect(linkedListToArray(result)).toEqual(expected);
  });
});
