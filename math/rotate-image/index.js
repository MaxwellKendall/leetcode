/**
 * @param {number[][]} matrix
 * @return {void}
 */
export function rotate(matrix) {
  // Reverse the matrix vertically
  matrix.reverse();

  // Transpose the matrix
  for (let i = 0; i < matrix.length; i++) {
    for (let j = i; j < matrix[i].length; j++) {
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
    }
  }
}
