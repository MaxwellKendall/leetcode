const attemptOne = (root) => {
  /**
        NOTE:
            if there are no children, we provide null values
        
        Steps:
            seems to just be straight forward bfs
            we just need to check for an unbalanced tree
                - a node may have zero children, but its sibling has two
                - a node may have only one child
        How?
            1. could we utilize a queue? first in first out?
            2. when the children are null
                a. could be the end of the tree
                b. could be an unbalanced subtree
    */

  const queue = [root];
  const solution = [];
  while (queue.length) {
    const [left, right] = queue.shift();
    if (!current) {
      const hasMoreItems = queue.length > 0; // if the queue has more items, it could be because the tree is unbalanced
      solution.push(null);
    } else {
      solution.push(current.val);
      queue.unshift([current.left, current.right]);
    }
  }
  return solution;
};

export function levelOrder(root) {
  const solution = [];
  const queue = [];
  if (root) {
    queue.push(root);
  }

  while (queue.length > 0) {
    const level = [];

    for (let i = 0, len = queue.length; i < len; i++) {
      const node = queue.shift();
      level.push(node.val);
      if (node.left) {
        queue.push(node.left);
      }
      if (node.right) {
        queue.push(node.right);
      }
    }
    solution.push(level);
  }
  return solution;
}
