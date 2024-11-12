[Leetcode](https://leetcode.com/problems/rotate-image/)
[Neetcode](https://neetcode.io/problems/rotate-matrix)

Given a square n x n matrix of integers matrix, rotate it by 90 degrees clockwise. You must rotate the matrix in-place. Do not allocate another 2D matrix and do the rotation.

```javascript
/**
 * @param {number[][]} matrix
 * @return {void}
 */
function rotate(matrix) {
  // Reverse the matrix vertically
  matrix.reverse();

  // Transpose the matrix
  for (let i = 0; i < matrix.length; i++) {
    for (let j = i; j < matrix[i].length; j++) {
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
    }
  }
}
```
