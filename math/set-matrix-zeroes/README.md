[Leetcode](https://leetcode.com/problems/set-matrix-zeroes/)
[Neetcode](https://neetcode.io/problems/set-zeroes-in-matrix)

@review math O(1) space solution

```javascript
/**
 * @param {number[][]} matrix
 * @return {void} Do not return anything, modify matrix in-place instead.
 */
var setZeroes = function (matrix) {
  const rows = Array.from({ length: matrix.length }).fill(false);
  const cols = Array.from({ length: matrix[0].length }).fill(false);

  for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < matrix[r].length; c++) {
      if (matrix[r][c] === 0) {
        rows[r] = true;
        cols[c] = true;
      }
    }
  }

  for (let i = 0; i < rows.length; i++) {
    if (rows[i] === true) {
      for (let cell = 0; cell < matrix[i].length; cell++) {
        matrix[i][cell] = 0;
      }
    }
  }

  for (let i = 0; i < cols.length; i++) {
    if (cols[i] === true) {
      for (let col = 0; col < matrix.length; col++) {
        matrix[col][i] = 0;
      }
    }
  }
};
```
