[Neetcode](https://neetcode.io/problems/islands-and-treasure)

Initial Solution:

```javascript
class Solution {
  /**
   * @param {number[][]} grid
   */
  islandsAndTreasure(grid) {
    /**
     * No diagonal traversal
     * 0 = treasure
     * -1 = blocked
     * n: size of grid
     * m: # of 0
     *
     * Approaches
     * 1. if 0, recalculate everything O(m*n) or O(n^2)
     * 2. if INF, find the next 0
     */
    const solution = [...grid];
    const findNextZero = (x, y, steps) => {
      if (x > grid.length || x < 0 || y > grid[0].length || y < 0)
        return undefined;
      if (grid[x][y] === 0) return steps;
      if (grid[x][y] === -1) return undefined;
      const possiblePaths = [
        findNextZero(x + 1, y, steps + 1),
        findNextZero(x - 1, y, steps + 1),
        findNextZero(x, y + 1, steps + 1),
        findNextZero(x, y - 1, steps + 1),
      ].filter((p) => !Number.isNaN(p));
      if (possiblePaths.length) {
        return Math.min(...possiblePaths);
      }
      return grid[r][c];
    };
    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < grid[r].length; c++) {
        if (grid[r][c] === 0) continue;
        if (grid[r][c] === -1) continue;
        const bestPath = findNextZero(r, c);
        solution[r][c] = bestPath;
      }
    }
    return solution;
  }
}
```

Solution: BFS

```javascript
export const islandsAndTreasure = (grid) => {
  /**
   * No diagonal traversal
   * 0 = treasure
   * -1 = blocked
   * n: size of grid
   * m: # of 0
   *
   * Approaches
   * 1. if 0, recalculate everything O(m*n) or O(n^2)
   * 2. if INF, find the next 0
   */
  const solution = [...grid];
  const q = [];
  const visited = new Set();
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c] === 0) {
        q.push([r, c]);
        visited.add(`${r},${c}`);
      }
    }
  }

  const updateQueue = (r, c) => {
    if (
      visited.has(`${r},${c}`) ||
      Math.min(r, c) < 0 ||
      r >= grid.length ||
      c >= grid[0].length ||
      grid[r][c] === -1
    ) {
      return;
    }
    visited.add(`${r},${c}`);
    q.push([r, c]);
  };

  let dist = 0;
  while (q.length) {
    // NOTE: the loop exits based on the original length of queue, not queue.length which is changed in the body of the loop!
    for (let i = 0, len = q.length; i < len; i++) {
      const [r, c] = q.shift();
      grid[r][c] = dist;
      updateQueue(r + 1, c);
      updateQueue(r - 1, c);
      updateQueue(r, c + 1);
      updateQueue(r, c - 1);
    }
    dist += 1;
  }
  return solution;
};
```
