/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */
/**
  NOTE: a binary tree has the following characteristics:
      1. each node has two children
      2. the child on the left is always less than the child on the right
  So, inversion requires:
      1. each node has two children
      2. but the child on the left is always greater than the child on the right
  
  Steps
      1. for each node, swap the left and right children
          a. node.left should be node.right
          b. node.right should be node.left
*/
export const invertBinaryTree = function (root) {
  const swapChildren = (node) => {
    if (!node) return;
    const { right, left } = node;
    if (right?.val !== null && left?.val !== null) {
      node.right = left;
      node.left = right;
      swapChildren(right);
      swapChildren(left);
    } else if (right?.val === null) {
      swapChildren(left);
    } else {
      swapChildren(right);
    }
  };

  swapChildren(root);

  return root;
};
