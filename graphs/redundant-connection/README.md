[Leetcode](https://leetcode.com/problems/redundant-connection/)
[Neetcode](https://neetcode.io/problems/redundant-connection)

@review union-find
@TODO graphs: implement solution

Algorithm used: [Union Find](https://neetcode.io/courses/advanced-algorithms/7)

```javascript
/**
 * @param {number[][]} edges
 * @return {number[]}
 */
var findRedundantConnection = function (edges) {
  /**
        Find the edge which creates a cycle
    
        Assumptions:
            1. this is an undirected graph
            2. ** only one edge exists which creates the cycle
                - this isnt so. There could be more than one and we're supposed to return the one that occurs last in the input

        Approach
            1. perform dfs
                a. add visited node to hash set
                b. if exists, we have a cycle
                c. we need to track the previous node
                d. the cycle would be the previous node + the current node
    */
  const adjacencyList = {};
  for (let [nodeA, nodeB] of edges) {
    if (!adjacencyList[nodeA]) {
      adjacencyList[nodeA] = [];
    }
    if (!adjacencyList[nodeB]) {
      adjacencyList[nodeB] = [];
    }
    // undirected graph: nodes are neighbors of one-another
    adjacencyList[nodeA].push(nodeB);
    adjacencyList[nodeB].push(nodeA);
  }

  const visited = new Set();
  const identifyCycle = (i, prev) => {
    // previous node points at an already visited node
    if (visited.has(i)) return [prev, i];
    visited.add(i);
    let solution = [];
    const adjacentNodes = adjacencyList[i] || [];
    for (let n of adjacentNodes) {
      if (solution.length) break;
      solution = identifyCycle(n, i);
    }
    return solution;
  };

  return identifyCycle(0, -1);
};
```

#union-find
