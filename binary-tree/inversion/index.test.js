import { invertBinaryTree } from './index';
import { createBinaryTree, treeToArray } from '../utils';

test('should invert a binary tree', () => {
  const root = createBinaryTree([4, 2, 7, 1, 3, 6, 9]);
  const invertedRoot = invertBinaryTree(root);
  expect(treeToArray(invertedRoot)).toEqual([4, 7, 2, 9, 6, 3, 1]);
});

test('should handle an empty tree', () => {
  const root = createBinaryTree([]);
  const invertedRoot = invertBinaryTree(root);
  expect(treeToArray(invertedRoot)).toEqual([]);
});

test('should handle a single node tree', () => {
  const root = createBinaryTree([1]);
  const invertedRoot = invertBinaryTree(root);
  expect(treeToArray(invertedRoot)).toEqual([1]);
});

test('should handle a tree with only left children', () => {
  const root = createBinaryTree([1, 2, null, 3]);
  const invertedRoot = invertBinaryTree(root);
  expect(treeToArray(invertedRoot)).toEqual([1, null, 2, null, 3]);
});
// create binary tree doesnt handle this input
test.skip('should handle a tree with only right children', () => {
  const root = createBinaryTree([1, null, 2, null, null, null, 3]);
  const invertedRoot = invertBinaryTree(root);
  expect(treeToArray(invertedRoot)).toEqual([1, 2, null, 3]);
});
