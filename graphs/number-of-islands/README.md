[Leetcode](https://leetcode.com/problems/number-of-islands/)
[Neetcode](https://neetcode.io/problems/count-number-of-islands)

> I love this problem. You can learn a lot about graphs from just this one problem.

One storage optimization is using the grid itself as a `visited` store rather than a set by flipoing all the `1s` to `0s` once they are visited.

```javascript
export const numIslands = function (grid) {
  /**
        Diaganoal lands do not count
        Requirements:
            1. keep track of visited indecies
            2. once you get to land, expand to as many indecies as possible to 
               visit the whole island
            3. once you cannot get to another land element, increment island count

        Approach:
            1. basic for loop wont really work
            2. for loop with a while loop?
    */
  let solution = 0;
  const visited = new Set();
  const visitEntireIsland = (r, c) => {
    if (visited.has(`${r},${c}`)) return;
    const isCoordinateOutOfBounds =
      0 > c || 0 > r || r >= grid.length || c >= grid[0].length;
    if (isCoordinateOutOfBounds) return;
    // look down (dont worry about looking up)
    // look left/right
    visited.add(`${r},${c}`);
    if (grid[r][c] === '1') {
      visitEntireIsland(r - 1, c); // look up
      visitEntireIsland(r + 1, c); // look down
      visitEntireIsland(r, c + 1); // look right
      visitEntireIsland(r, c - 1); // look left
    }
  };
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (visited.has(`${r},${c}`)) continue;
      if (grid[r][c] === '0') continue;
      visitEntireIsland(r, c);
      solution += 1;
    }
  }
  return solution;
};
```
