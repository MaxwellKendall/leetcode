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
 * @return {number[]}
 */
export const rightSideView = function (root) {
  /**
    - This is BFS because of the ordering we want
    - Level order traversal because 
        if right is null and 
    */

  const solution = [];
  const q = [root];
  while (q.length > 0) {
    let rightMostNode = null;
    const nodesAtLevel = q.length;
    for (let i = 0; i < nodesAtLevel; i++) {
      const current = q.shift();
      if (current) {
        // this will always be the last non-null node in the level
        rightMostNode = current;
        // order matters, left first, then right.
        q.push(current.left);
        q.push(current.right);
      }
    }
    if (rightMostNode) {
      solution.push(rightMostNode.val);
    }
  }
  return solution;
};
