import { reverseLinkedList } from './index';
import { createLinkedList, linkedListToArray } from '../utils';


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
