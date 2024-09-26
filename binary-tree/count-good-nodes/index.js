const withMutableVariable = (root) => {
  let solution = 0;
  if (!root || !root.val === null) return solution;
  const dfs = (node, maxAncestor) => {
    if (!node) return;
    if (node.val >= maxAncestor) {
      solution += 1;
    }
    dfs(node.left, Math.max(node.val, maxAncestor));
    dfs(node.right, Math.max(node.val, maxAncestor));
  };
  dfs(root.left, root.val);
  dfs(root.right, root.val);
  return solution + 1; // +1 because the root is always valid!
};

const withBetterReturn = (root) => {
  if (!root || !root.val === null) return 0;
  const dfs = (node, maxAncestor) => {
    let incrementer = 0;
    if (!node) return incrementer;
    if (node.val >= maxAncestor) {
      incrementer = 1;
    }
    return (
      incrementer +
      dfs(node.left, Math.max(node.val, maxAncestor)) +
      dfs(node.right, Math.max(node.val, maxAncestor))
    );
  };

  return 1 + dfs(root.left, root.val) + dfs(root.right, root.val);
};

export const countGoodNodes = withBetterReturn;
