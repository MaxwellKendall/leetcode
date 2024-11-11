[Leetcode](https://leetcode.com/problems/merge-intervals/)
[Neetcode](https://neetcode.io/problems/merge-intervals)

We can reason with these problems visually using a number line like so:
![diagram.png](./merge/number-line.png)

```javascript
/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
var merge = function (intervals) {
  const start = 0,
    end = 1;
  if (intervals.length <= 1) return intervals;
  const sortedIntervals = intervals.sort((a, b) => a[0] - b[0]);
  const solution = [sortedIntervals[0]];

  for (const interval of intervals) {
    const prev = solution[solution.length - 1];
    if (prev[end] >= interval[start]) {
      // overlap
      solution[solution.length - 1][end] = Math.max(prev[end], interval[end]);
    } else {
      solution.push(interval);
    }
  }

  return solution;
};
```

Greedy:

```javascript
class Solution {
  /**
   * @param {number[][]} intervals
   * @return {number[][]}
   */
  merge(intervals) {
    let max = 0;
    for (let i = 0; i < intervals.length; i++) {
      max = Math.max(intervals[i][0], max);
    }

    let mp = new Array(max + 1).fill(0);
    for (let i = 0; i < intervals.length; i++) {
      let start = intervals[i][0];
      let end = intervals[i][1];
      mp[start] = Math.max(end + 1, mp[start]);
    }

    let res = [];
    let have = -1;
    let intervalStart = -1;
    for (let i = 0; i < mp.length; i++) {
      if (mp[i] !== 0) {
        if (intervalStart === -1) intervalStart = i;
        have = Math.max(mp[i] - 1, have);
      }
      if (have === i) {
        res.push([intervalStart, have]);
        have = -1;
        intervalStart = -1;
      }
    }

    if (intervalStart !== -1) {
      res.push([intervalStart, have]);
    }

    return res;
  }
}
```
