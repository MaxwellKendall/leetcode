/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
export const searchMatrix = function (matrix, target) {
  /**
        NOTES:
            1. rows sorted in asc order
            2. cells considered vertically (columns) are sorted in asc order
            3. requirement: O(log m * n)
        
        Steps:
            1. using grid notation r[x][y]
            2. derive some value for each position; ie, in 9x9 r[0][8] = 0*9 + 8 (8), [1][0] = 1*9 + 0 (9), [4][3] 9 * 4 + 3 (39)
            2. perform binary search on the rows and columns 
    */
  const rows = matrix.length; // 0
  const columns = matrix[0].length;
  let l = 0,
    r = rows * columns; //
  while (l <= r) {
    const mid = Math.floor((l + r) / 2);
    const row = Math.floor(mid / rows);
    if (row >= rows) return false;
    const col = Math.floor(mid - row * rows);
    if (matrix[row][col] === target) return true;
    if (matrix[row][col] > target) {
      r = mid - 1;
    } else {
      l = mid + 1;
    }
  }
  return false;
};

/**
    3 rows, 4 cols
        mid = 6
        row = 2
        col = 6 - (2* 3)
*/
