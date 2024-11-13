[Leetcode](https://leetcode.com/problems/spiral-matrix)

@todo math this solution doesn't pass everything in leetcode

```javascript
export function spiralOrder(matrix) {
  const verticalN = matrix.length - 1,
    horizontalN = matrix[0].length - 1;
  let top = 0,
    right = horizontalN,
    bottom = verticalN,
    left = 0;
  const solution = [];

  while (top <= bottom) {
    // top segment
    for (let c = left; c <= right; c++) {
      const row = matrix[top];
      solution.push(row[c]);
    }
    top++;

    if (!(left < right && top < bottom)) {
      break;
    }

    // right segment
    for (let r = top; r <= bottom; r++) {
      const row = matrix[r];
      solution.push(row[right]);
    }
    right--;

    // bottom segment
    for (let c = right; c >= left; c--) {
      const row = matrix[bottom];
      solution.push(row[c]);
    }
    bottom--;

    // left segment
    for (let r = bottom; r >= top; r--) {
      const row = matrix[r];
      solution.push(row[left]);
    }
    left++;
  }

  return solution;
}
```
