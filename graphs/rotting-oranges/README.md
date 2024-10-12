[Leetcode](https://leetcode.com/problems/rotting-oranges/)
[Neetcode](https://neetcode.io/problems/rotting-fruit)

Solution: Matrix BFS
```javascript
/**
 * @param {number[][]} grid
 * @return {number}
 */
var orangesRotting = function(grid) {
    /**
        rotten orange = 2
        fresh organge = 1

        "minimum number of minutes where each cell has a fresh orange" is better stated as "maximum number of minutes for a fresh orange to exist in the cell (+ 1)"

        - determine the minimum minutes `m` for every fresh orange to spoil.

        - every minute `m` a fresh-orange becomes spoiled if it touches a spoiled orange

        requirements: (1) there must be a path from a rotten orange to every other orange
                        (a) 
                      (2) return the longest path

        approach:
            1. find all rotten oranges + count fresh oranges
            2. loop all to expand to all neighbors one cell
            3. repeat until there are no more paths for spoiled oranges
            4. count the number of newly-spoiled oranges
            5. count the number of times the loop executes (minutes)
            6. if newly-spoiled oranges = fresh oranges,
    */
    const q = [];
    let freshOranges = 0;
    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[r].length; c++) {
            if (grid[r][c] === 2) q.push([r, c]);
            if (grid[r][c] === 1) freshOranges++;
        }
    }
    if (freshOranges === 0) return 0;

    const spoilAllFresh = (r, c) => {
        if (
            Math.min(r, c) < 0 ||
            r >= grid.length ||
            c >= grid[0].length ||
            grid[r][c] === 0 ||
            grid[r][c] === 2
        ) {
            return;
        }
        grid[r][c] = 2;
        freshOranges -= 1;
        q.push([r, c]);
    }
    
    let minutes = 0;
    while (q.length && freshOranges > 0) {
        for (let i = 0, len = q.length; i < len; i++) {
            const [r, c] = q.shift();
            spoilAllFresh(r + 1, c);
            spoilAllFresh(r - 1, c);
            spoilAllFresh(r, c + 1);
            spoilAllFresh(r, c - 1);
        }
        minutes += 1;
    }
    if (freshOranges === 0) return minutes;
    return -1;
};
```