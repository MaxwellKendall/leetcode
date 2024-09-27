function TreeNode(val, left, right) {
  this.val = val === undefined ? 0 : val;
  this.left = left === undefined ? null : left;
  this.right = right === undefined ? null : right;
}

/**
 * @param {TreeNode} root
 * @param {number} k
 * @return {number}
 */
export const kthSmallest = function (root, k) {
  /**
   * SMH read the problem completely wrong.
    A binary search tree has some properties that will make this easier:

    Insertion: 
        - find the appropriate subtree
        - within that subtree, look for the case where
            (on the left): node.val > k
            (on the right): node.val < k
        - update the children to respect: val > node.left && val < node.right

    Retrieve the K smallest:
        - look to the left sub tree
        - get all the items on the leftmost side

    steps:
        1. use bfs for insertion
        2. get the inserted node as the new root
*/

  const stack = [];
  let cursor = root;
  while (stack.length > 0 || cursor !== null) {
    // first: // strip all the left nodes into stack first
    while (cursor !== null) {
      stack.push(cursor);
      cursor = cursor.left;
    }
    cursor = stack.pop();
    k--;
    if (k === 0) {
      return cursor.val;
    }
    cursor = cursor.right;
  }
};
