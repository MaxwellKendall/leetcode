/*
 * @param {number[][]} grid
 */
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
