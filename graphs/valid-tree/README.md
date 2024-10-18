[Neetcode](https://neetcode.io/problems/valid-tree)
[Leetcode](https://leetcode.com/problems/graph-valid-tree/description/)

This problem assumes a sound understanding of a `valid tree`:

> Trees are distinct from graphs in two ways:
>
> 1. they do not have loops/cycles
> 2. all nodes are connected

Another complicating element to this graph is that it is `undirected`. Meaning
connected nodes are connected bi-directionally. In other words:

> [0, 1] is the same as [1, 0]

```javascript
const validTree = (n, edges) => {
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
```

#adjacency-list
#graph-cycle-detection
#trees
#dfs
