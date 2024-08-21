/**
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {boolean}
 */
export const isSameTree = function (p, q) {
  /**
        Steps
            1. walk along each branch
            2. perform a comparison on each node
     */
  const bfs = (a, b) => {
    if (a && b) {
      const valA = a.val;
      const valB = b.val;
      if (valA !== valB) return false;
      return bfs(a.right, b.right) && bfs(a.left, b.left);
    }
    return !a && !b;
  };

  return bfs(p, q);
};
