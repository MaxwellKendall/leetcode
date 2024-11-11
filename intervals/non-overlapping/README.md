[Leetcode](https://leetcode.com/problems/non-overlapping-intervals/description/)
[Neetcode](https://neetcode.io/problems/non-overlapping-intervals)

```javascript
/**
 * @param {number[][]} intervals
 * @return {number}
 */
var eraseOverlapIntervals = function (intervals) {
  /**
        Non-overlapping in this case requires:
            endTime = 3, startTime = 3
                isOverlapping = (3 , 3) -> false
            
            endTime = 3, startTime = 2
                isOverlapping = (3 , 2) -> true
        
        Steps:
            1. sort by start time
            2. if overlapping, keep the one which ends first to reduce chance of future overlaps
    */
  const start = 0,
    end = 1;
  let removeCount = 0;
  intervals.sort((a, b) => a[0] - b[0]);

  let previousEnd = -Infinity;
  for (const interval of intervals) {
    if (previousEnd > interval[start]) {
      /**
                NOTE: 
                This value represents the interval we are "keeping." We want to remove
                the interval with the greatest endTime. So by updating previousEnd, we 
                choose the minimum between the two overlapping intervals.
            */
      previousEnd = Math.min(interval[end], previousEnd);
      removeCount++;
    } else {
      previousEnd = interval[end];
    }
  }

  return removeCount;
};
```
