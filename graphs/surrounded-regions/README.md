[Leetcode](https://leetcode.com/problems/surrounded-regions/description/)
[Neetcode](https://neetcode.io/problems/surrounded-regions)

@TODO graphs: implement solution
@Takeaway graphs: approach the problem negatively

In general, I misunderstood the requirements here. The solution the requirements demands is more complex
than what I implemented.

The trick in this problem, and it seems in many graph problems, is to assert the prompt negatively and approach it
that way as well. For instance, here the way we "identify all the surrounded regions" is by "identifying the unsurrounded regions"
which is far more of a reasonable task.

Then, with the unsurrounded regions identified, we are able to safely conclude the other regions are surrounded.

```javascript
/**
 * @param {character[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
var solve = function(board) {
    /**
        Looking for "O" cells which are:
            - not on the edge of the board
            - "surrounded" by 'X'
        
        Example 1: 1 region
        [
            ["X","X","X","X"],
            ["X","O","O","X"],
            ["X","X","O","X"],
            ["X","O","X","X"]
        ]
        [
            ["X","X","X","X"],
            ["X","X","X","X"],
            ["X","X","X","X"],
            ["X","O","X","X"]
        ]
        Example 2: 0 regions
        [
            ["X","O","O","X"],
            ["X","O","O","X"],
            ["X","O","O","X"],
            ["X","O","O","X"]
        ]
        Example 3: 0 regions
        [
            ["X","O","X","X"],
            ["X","O","O","X"],
            ["X","O","O","X"],
            ["X","O","X","X"]
        ]

        Approach 1
            1. add distinct regions
                a. once you get a "O", visit as many connected "O"'s as possible
                b. add each index to a visited set
            2. for regions, filter to onces that are surrounded
                a. not on edge
                b. identify borders of region
                c. assert that each cell on the border connects to an "X"
            3. update input with an "X" for each coordinate in the filtered regions
        
        Approach 2
            1. at "O" 
                a. visit entire region
                b. validate it along the way
                    i. not on an edge
                    ii. border of region connects to an "X"
                c. if invalid, mark as visited
                d. if valid, mark as visited and update values in input
    */
    const getValidRegion = (r, c, visited, currentRegion = []) => {
        visited.add(`${r},${c}`);
        
        if (r === 0 || r === board.length - 1) return [];
        if (c === 0 || r === board[r].length - 1) return [];
        

    }
    const visited = new Set();
    for (let r = 0; r < board.length; r++) {
        for (let c = 0; c < board[r].length; c++) {
            if (visited.has(`${r},${c}`)) continue;
            visited.add(`${r},${c}`);
            if (board[r][c] === "0") {
                const validRegion = getValidRegion(r, c);
                validRegion.forEach(coor => {
                    board[coor[0]][coor[1]] = "X"
                });
            }
        }
    }
};
```