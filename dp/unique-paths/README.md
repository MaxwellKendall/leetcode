[Leetcode](https://leetcode.com/problems/unique-paths/description/)

@review dp retry this one!

## Summary

Each cell represents the number of paths to the finish from that point.

```javascript
/**
 *
 * @param {*} m number of rows
 * @param {*} n number of columns per row
 */
const recursion = function (m, n) {
  const dfs = (i, j) => {
    if (i === m - 1 && j === n - 1) {
      return 1;
    }
    if (i >= m || j >= n) {
      return 0;
    }
    return dfs(i + 1, j) + dfs(i, j + 1);
  };
  return dfs(0, 0);
};

const memoizedRecursion = function (m, n) {
  const cache = new Map();

  const dfs = (i, j) => {
    const key = `${i},${j}`;
    if (cache.has(key)) {
      return cache.get(key);
    }
    if (i === m - 1 && j === n - 1) {
      cache.set(key, 1);
      return 1;
    }
    if (i >= m || j >= n) {
      cache.set(key, 1);
      return 0;
    }
    const result = dfs(i + 1, j) + dfs(i, j + 1);
    cache.set(key, result);
    return cache.get(key);
  };

  return dfs(0, 0);
};

const optimizedMemo = function (m, n) {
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
};
```
