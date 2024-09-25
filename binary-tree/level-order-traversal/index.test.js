import { levelOrder } from './index';
import { createBinaryTree } from '../utils';

describe('levelOrder', () => {
    test.skip('should return an empty array for an empty tree', () => {
        expect(levelOrder(null)).toEqual([]);
    });

    test.skip('should return a single level for a tree with one node', () => {
        const tree = createBinaryTree([1]);
        expect(levelOrder(tree)).toEqual([[1]]);
    });

    test.skip('should handle a tree with multiple levels', () => {
        const tree = createBinaryTree([1, 2, 3, 4, 5, 6, 7]);
        expect(levelOrder(tree)).toEqual([[1], [2, 3], [4, 5, 6, 7]]);
    });

    test('should handle an unbalanced tree', () => {
        const tree = createBinaryTree([1, 2, 3, null, null, 4, 5]);
        expect(levelOrder(tree)).toEqual([[1], [2, 3], [null, null], [4, 5]]);
    })
});
