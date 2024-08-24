export const diameterOfBinaryTree = function (root) {
  /**
        Assumptions:
        1. The length of a path can be calculated by summing together (height - 1) of both left/right

        Steps:
        1. get the height of the tree on both sides
        2. Add it together
        3. this isnt always the longest path, however, because there could be a bigger value lower in the tree
        4. As you get the height, keep track of the longest path
     */

  let longestPath = 0;

  const getHeight = (node) => {
    if (!node) return 0;

    const left = getHeight(node.left);
    const right = getHeight(node.right);

    longestPath = Math.max(longestPath, left + right);

    return 1 + Math.max(left, right);
  };

  getHeight(root);

  return longestPath;
};
