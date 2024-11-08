[Leetcode](https://leetcode.com/problems/insert-interval/)
[Neetcode](https://neetcode.io/problems/insert-new-interval)

@review solution

```javascript
/**
 * @param {number[][]} intervals
 * @param {number[]} newInterval
 * @return {number[][]}
 */
var insert = function (intervals, newInterval) {
  const result = [],
    start = 0,
    end = 1,
    n = intervals.length;
  let i = 0;

  // intervals ending before new interval starts
  while (i < n && newInterval[start] > intervals[i][end]) {
    result.push(intervals[i]);
    i++;
  }

  // intervals starting before new interval ends
  while (i < n && newInterval[end] >= intervals[i][start]) {
    newInterval[start] = Math.min(newInterval[start], intervals[i][start]);
    newInterval[end] = Math.max(newInterval[end], intervals[i][end]);
    i++;
  }
  result.push(newInterval);

  while (i < n) {
    result.push(intervals[i]);
    i++;
  }

  return result;
};
```
