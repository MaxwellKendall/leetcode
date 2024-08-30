// Function to create a new tree node
export function createNode(value) {
  return {
    val: value,
    left: null,
    right: null,
  };
}

// Recursive function to build a binary tree of a given height
export function createTree(currentValue, maxHeight, currentHeight = 1) {
  if (currentHeight > maxHeight) return null;
  const node = createNode(currentValue);
  node.left = createTree(currentValue * 2, maxHeight, currentHeight + 1);
  node.right = createTree(currentValue * 2 + 1, maxHeight, currentHeight + 1);
  return node;
}

// Helper function to create a binary tree from an array
export function createBinaryTree(arr) {
  if (!arr.length) return null;

  const root = createNode(arr[0]);
  const queue = [root];
  let i = 1;

  while (i < arr.length) {
    const current = queue.shift() || null;

    if (arr[i] !== null) {
      current.left = createNode(arr[i]);
      queue.push(current.left);
    }
    i++;

    if (i < arr.length && arr[i] !== null) {
      current.right = createNode(arr[i]);
      queue.push(current.right);
    }
    i++;
  }

  return root;
}

export function treeToArray(root) {
  if (!root) return [];
  const result = [];
  const queue = [root];
  while (queue.length) {
    const current = queue.shift();
    if (current) {
      result.push(current.val);
      queue.push(current.left);
      queue.push(current.right);
    } else {
      result.push(null);
    }
  }
  // Remove trailing nulls
  while (result[result.length - 1] === null) {
    result.pop();
  }
  return result;
}
