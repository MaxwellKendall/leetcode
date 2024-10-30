[Leetcode](https://leetcode.com/problems/unique-paths/description/)

@review dp retry this one!

## Summary

Each cell represents the number of paths to the finish from that point.

```javascript
function uniquePaths(m, n) {
  // every cell in the bottom row only has one path
  let lastRow = new Array(n).fill(1);

  // m - 1 because we already have the bottom row filled
  for (let i = 0; i < m - 1; i++) {
    const nextRow = new Array(n).fill(1);
    // n - 2 because the last column is always 1
    for (let j = n - 2; j >= 0; j--) {
      const pathsToTheRight = nextRow[j + 1];
      const pathsUnderneath = lastRow[j];
      nextRow[j] = pathsToTheRight + pathsUnderneath;
    }
    lastRow = nextRow;
  }

  // this will be the first row after the loop
  return lastRow[0];
}
```
