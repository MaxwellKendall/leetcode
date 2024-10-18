/**
 * @param {character[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
export const solve = function (board) {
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
        Approach
            1. start at borders (board[0], board[0][i], board[-1], board[-1][i])
            2. perform DFS to identify all 0 cells that are connected to the border
            3. count each region that is not connected to these cells
    */

  const visited = new Set();
  const getNeighbors = (coords) => {
    const [r, c] = coords;
    return [
      [r + 1, c],
      [r - 1, c],
      [r, c + 1],
      [r, c - 1],
    ];
  };
  const dfs = (coords, swap = 'X') => {
    const [r, c] = coords;
    if (r >= board.length || 0 > r || c >= board[r].length || 0 > c) return;
    if (visited.has(`${r},${c}`)) return;
    const value = board[r][c];
    visited.add(`${r},${c}`);
    if (value !== 'O') return;

    // we have a potential region, exhaust it
    board[r][c] = swap;
    const allNeighbors = getNeighbors(coords);
    for (let n of allNeighbors) {
      dfs(n, swap);
    }
  };

  const excluded = 'T';

  // exclude first and last rows
  for (let c = 0; c < board[0].length; c++) {
    dfs([0, c], excluded);
    dfs([board.length - 1, c], excluded);
  }

  // exclude first and last columns
  for (let r = 0; r < board.length; r++) {
    dfs([r, 0], excluded);
    dfs([r, board[r].length - 1], excluded);
  }

  // swap regions not connected to the boarder
  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[r].length; c++) {
      if (visited.has(`${r},${c}`)) continue;
      dfs([r, c]);
    }
  }

  // swap excluded regions back to 'O'
  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[r].length; c++) {
      if (board[r][c] === excluded) {
        board[r][c] = 'O';
      }
    }
  }
};
