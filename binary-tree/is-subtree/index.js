/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @param {TreeNode} subRoot
 * @return {boolean}
 */
const isSametree = (a, b) => {
  if (!a && !b) return true;

  const canPerformComparison = a && b;
  if (!canPerformComparison) return false;

  // when a matching root has been found, the && operator ensures both sides match
  if (a.val === b.val) return isSametree(a.left, b.left) && isSametree(a.right, b.right);
  return false;
};

export const isSubtree = function (root, subRoot) {
  /**
        Notes:
        1. This requires an O(n) traversal in the worst case

        Edge Cases:
        1. What if the subRoot.val is present in more than one node of root?
        
        Steps
            1. look at root first rather than leaves
            2. compare root values
            3. if different, keep traversing the root tree
            4. if the same, traverse both trees, performing a comparison along the way
            5. if the children are different or missing, there is no 
    */
  if (!subRoot) return true;
  if (!root) return false;

  const isSameTree = isSametree(root, subRoot);
  if (isSameTree) return true;
  return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
};
