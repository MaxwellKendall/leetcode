export const diameterOfBinaryTree = function (root) {
  /**
        NOTE: 
            1. The diameter is the max depth (or height) of one side plus the max depth (or height) of the other side **of any subtree**
            3. Yes :point-up: BUT if we calculate the max depth from the root
        
        Steps:
            1. find max depth for right and left subtree
            2. subtract one to represent the edges rather than the depth
            3. calculate the sum
     */

  let diameter = 0;

  const dfs = (node) => {
    if (!node) return 0;
    const right = dfs(node.right);
    const left = dfs(node.left);
    // calculating diamater, we omit the +1 to ensure we are counting the edges rather than the nodes.
    diameter = Math.max(diameter, right + left);
    // calculating the height of this node
    return 1 + Math.max(right, left);
  };

  dfs(root);

  return diameter;
};
