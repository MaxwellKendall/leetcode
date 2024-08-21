/**
 * @param {TreeNode} root
 * @return {number}
 */
export const maxDepth = function (root) {
  /**
        Steps
        1. from the root, traverse down to the deepest leaf node
        2. since there are only two children per node, we can just return the max of one or the other
        3. compare left vs right
     */

  if (!root) return 0;

  const dfs = (node) => {
    if (!node) return 0;
    return 1 + Math.max(dfs(node.left), dfs(node.right));
  };

  return dfs(root);
};
