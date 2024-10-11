export function _Node(val, neighbors) {
  this.val = val === undefined ? 0 : val;
  this.neighbors = neighbors === undefined ? [] : neighbors;
}

/**
 * @param {_Node} node
 * @return {_Node}
 */
export const cloneGraph = function (node) {
  const newNodesByOldNodes = new Map();

  const cloneNodes = (n) => {
    if (!n) return null;
    const hasNode = newNodesByOldNodes.has(n);
    if (hasNode) {
      return newNodesByOldNodes.get(n);
    }
    const newNode = new _Node(n.val);
    newNodesByOldNodes.set(n, newNode);

    n.neighbors.forEach((nb) => {
      newNode.neighbors.push(cloneNodes(nb));
    });

    return newNode;
  };

  return cloneNodes(node);
};
