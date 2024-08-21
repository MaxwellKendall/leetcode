import { measurePerformance } from '../../../utils';

/**
 * NOTE: A height-balanced binary tree is a binary tree in which the depth of the two subtrees of every node never differs by more than one.
 * This means that the height may be balanced relative to the root (both left and right from root are the same) but the subtree under each
 * child may not be.
 * @param {TreeNode} root
 * @return {boolean}
 */
export const initialSolution = function (root) {
  /**
     
        Steps:
            1. get max depth (height) of one side
            2. get max depth (height) of the other side
            3. at every level, compare the height difference of subtree
     */
  if (!root) return true;
  let diff = 0;

  const _isBalanced = (diff) =>
    diff <= 1 && // left gt right
    diff >= -1; // left lt right

  const dfs = (node) => {
    if (!node) return 0;
    if (_isBalanced(diff)) {
      const left = dfs(node.left);
      const right = dfs(node.right);
      diff = _isBalanced(diff) ? left - right : diff;
      return 1 + Math.max(left, right);
    }
    diff = -Infinity;
    // for consistent return we return -Infinity.
    // the point here is just to optimize for an early return.
    // as soon as we know the tree is unbalanced, we can stop searching the tree
    return -Infinity;
  };

  dfs(root);

  return _isBalanced(diff);
};

/**
 * @param {TreeNode} root
 * @return {boolean}
 */
const optimizedSolution = function (root) {
  /**
        Steps:
            1. get max depth (height) of one side
            2. get max depth (height) of the other side
            3. at every level, compare the height difference of subtree
            4. return an array, [isBalanced, maxHeightOfChildren]
     */
  if (!root) return true;

  /**
   * @param {binaryTree} node
   * @returns [isBalanced, maxHeightOfChildren]
   */
  const dfs = (node) => {
    if (!node) {
      return [true, 0];
    }
    const [leftIsBalanced, left] = dfs(node.left);
    const [rightIsBalanced, right] = dfs(node.right);
    const height = 1 + Math.max(left, right);
    const diff = Math.abs(left - right);
    const isSubtreeBalanced = diff <= 1 && leftIsBalanced && rightIsBalanced;
    return [isSubtreeBalanced, height];
  };

  const [solution] = dfs(root);

  return solution;
};

export const isBalanced = measurePerformance(initialSolution);
