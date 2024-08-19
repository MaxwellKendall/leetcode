import { hasCycle } from './index';
import { createLinkedListWithCycle } from '../utils';

test('should detect a cycle in a linked list', () => {
  const head = createLinkedListWithCycle([3, 2, 0, -4], 1, [0, 3]);
  expect(hasCycle(head)).toBe(true);
});

test('should detect no cycle in a linked list', () => {
  const head = createLinkedListWithCycle([1, 2], -1);
  expect(hasCycle(head)).toBe(false);
});

test('should detect a cycle in a single node linked list', () => {
  const head = createLinkedListWithCycle([1]);
  expect(hasCycle(head)).toBe(false);
});

test('should detect no cycle in an empty linked list', () => {
  const head = createLinkedListWithCycle([], -1);
  expect(hasCycle(head)).toBe(false);
});

test('should detect no cycle in a single node linked list without cycle', () => {
  const head = createLinkedListWithCycle([1], -1);
  expect(hasCycle(head)).toBe(false);
});
