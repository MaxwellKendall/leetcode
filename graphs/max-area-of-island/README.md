[Leetcode](https://leetcode.com/problems/max-area-of-island/)
[Neetcode](https://neetcode.io/problems/max-area-of-island)

Very simple after doing number of islands.

```javascript
/**
 * @param {number[][]} grid
 * @return {number}
 */
var maxAreaOfIsland = function(grid) {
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
        if (visited.has(`${r},${c}`)) return 0;
        const isCoordinateOutOfBounds = (
            0 > c ||
            0 > r ||
            r >= grid.length ||
            c >= grid[0].length
        )
        if (isCoordinateOutOfBounds) return 0;
        visited.add(`${r},${c}`);
        if (grid[r][c] === 1) {
            return 1 +
            visitEntireIsland(r - 1, c) + // look up
            visitEntireIsland(r + 1, c) + // look down
            visitEntireIsland(r, c + 1) + // look right
            visitEntireIsland(r, c - 1) // look left
        }
        return 0;
    }
    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[r].length; c++) {
            if (visited.has(`${r},${c}`)) continue;
            if (grid[r][c] === 0) continue;
            solution = Math.max(solution, visitEntireIsland(r, c));
        }
    }
    return solution;    
};
```