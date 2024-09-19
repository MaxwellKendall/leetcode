import { reorderList } from './index';
import { createLinkedList, linkedListToArray } from '../utils';

test('reorderList with even number of nodes', () => {
    let head = createLinkedList([1, 2, 3, 4]);
    reorderList(head);
    expect(linkedListToArray(head)).toEqual([1, 4, 2, 3]);
});

test('reorderList with odd number of nodes', () => {
    let head = createLinkedList([1, 2, 3, 4, 5]);
    reorderList(head);
    expect(linkedListToArray(head)).toEqual([1, 5, 2, 4, 3]);
});

test('reorderList with single node', () => {
    let head = createLinkedList([1]);
    reorderList(head);
    expect(linkedListToArray(head)).toEqual([1]);
});

test('reorderList with two nodes', () => {
    let head = createLinkedList([1, 2]);
    reorderList(head);
    expect(linkedListToArray(head)).toEqual([1, 2]);
});

test('reorderList with empty list', () => {
    let head = createLinkedList([]);
    reorderList(head);
    expect(linkedListToArray(head)).toEqual([]);
});
test('reorderList with odd number of nodes', () => {
    let head = arrayToList([1, 2, 3, 4, 5]);
    reorderList(head);
    expect(listToArray(head)).toEqual([1, 5, 2, 4, 3]);
});

test('reorderList with single node', () => {
    let head = arrayToList([1]);
    reorderList(head);
    expect(listToArray(head)).toEqual([1]);
});

test('reorderList with two nodes', () => {
    let head = arrayToList([1, 2]);
    reorderList(head);
    expect(listToArray(head)).toEqual([1, 2]);
});

test('reorderList with empty list', () => {
    let head = arrayToList([]);
    reorderList(head);
    expect(listToArray(head)).toEqual([]);
});