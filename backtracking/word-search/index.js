/**
 * @param {character[][]} board
 * @param {string} word
 * @return {boolean}
 */
export const exist = function (board, word) {
  /**
        At each letter, we are presented with the following choices:
            1. vertical   @ r - 1
            2. vertical   @ r + 1
            3. horizontal @ c - 1
            4. horizontal @ c + 1
        Diagonal moves are not permitted:
            1&3 together (ie; r - 1, c - 1)

        When making these four choices, we must exclude previously
        chosen coordinates. From example 1:
            @ (0, 2): choice (3) is excluded
        
        Question 1: How do we know that?

        Return if no next-step exists with the target

    */

  const getNext = ([x, y], path) => {
    const nextCoordinates = [];
    const cols = board[0];
    if (board.length > x + 1) {
      nextCoordinates.push([x + 1, y]);
    }
    if (x - 1 >= 0) {
      nextCoordinates.push([x - 1, y]);
    }
    if (cols.length > y + 1) {
      nextCoordinates.push([x, y + 1]);
    }
    if (y - 1 >= 0) {
      nextCoordinates.push([x, y - 1]);
    }
    return nextCoordinates.filter((coor) => notPreviouslyChosen(coor, path));
  };

  const notPreviouslyChosen = ([x, y], path) => {
    return !path.some(([x0, y0]) => {
      return x0 === x && y0 === y;
    });
  };

  /**
        @param: start: { x, y }
        @param: target: number,
        @param: path: [[x0,y0], ...]
    */
  const searchBoard = (start, target, path) => {
    if (target >= word.length) return true;
    const nextSteps = getNext(start, path).filter(([x, y]) => {
      // some available next step contains the next needed letter
      return board[x][y] === word[target];
    });

    for (let i = 0; i < nextSteps.length; i++) {
      const result = searchBoard(nextSteps[i], target + 1, [
        ...path,
        nextSteps[i],
      ]);
      if (result) return true;
    }
    return false;
  };

  let solution = false;
  for (let r = 0; r < board.length; r++) {
    if (solution) break;
    for (let c = 0; c < board[r].length; c++) {
        if (solution) break;
        const char = board[r][c];
        if (char === word[0]) {
            solution = solution || searchBoard([r, c], 1, [[r, c]]);
        }
    }
  }
  return solution;
};
