const attempt = (n, edges) => {
  /**
   * Validate:
   *
   * 1. Every node is connected
   * 2. There are no cycle or loops
   */
  const map = new Map();
  for (let i = 0; i < edges.length; i++) {
    const [parent, child] = edges[i];
    if (!map.get(parent)) {
      map.set(parent, []);
    }
    map.get(parent).push(child);
  }

  const validateUniqueDescendents = (node, cycle) => {
    if (cycle.has(node)) return false;
    cycle.add(node);
    const descendents = map.get(node) || [];
    for (let n of descendents) {
      if (!validateUniqueDescendents(n, cycle)) return false;
    }
    return true;
  };

  const cycle = new Set();
  for (let i = 0; i < edges.length; i++) {
    const [parent] = edges[i];
    cycle.add(parent);
    const descendents = map.get(parent);
    for (let j = 0; j < descendents.length; j++) {
      if (!validateUniqueDescendents(descendents[j], cycle)) return false;
    }
    if (cycle.size !== n) return false;
  }
  return true;
};

const solution = (n, edges) => {
  /**
   * Standard graph traversal.
   *
   * Detect when a graph is a tree:
   *   1. Is connected: visisted.size === n
   *   2. Is without loops
   *
   * Given this is an undirected graph, we have to avoid a false positive
   * cycle detection.
   * - store the previously visited node
   */
  if (n === 0) return true;

  // adjacency list representing an undirected graph
  const map = new Array(n).fill(0).reduce((obj, _, i) => {
    obj[i] = [];
    return obj;
  }, {});
  for (let i = 0; i < edges.length; i++) {
    const [n1, n2] = edges[i];
    map[n1].push(n2);
    map[n2].push(n1);
  }

  const visited = new Set();
  const validateNodes = (i, prev) => {
    // this is a cycle
    if (visited.has(i)) return false;
    visited.add(i);
    for (let j of map[i]) {
      if (j === prev) continue;
      // loop detection
      if (!validateNodes(j, i)) return false;
    }
    return true;
  };

  return validateNodes(0, -1) && visited.size === n;
};

export const validTree = solution;
