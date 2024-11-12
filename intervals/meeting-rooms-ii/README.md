[Neetcode](https://neetcode.io/problems/meeting-schedule-ii)

#sweep-line alogrithm

Two Pointers:

```javascript
/**
 * @param {Interval[]} intervals
 * @returns {number}
 * Count the highest number of concurrent meetings at any time
 */
function minMeetingRooms(intervals) {
  const start = intervals.map((i) => i.start).sort((a, b) => a - b);
  const end = intervals.map((i) => i.end).sort((a, b) => a - b);

  let res = 0,
    count = 0,
    s = 0,
    e = 0;
  while (s < intervals.length) {
    if (start[s] < end[e]) {
      s++;
      count++;
    } else {
      e++;
      count--;
    }
    res = Math.max(res, count);
  }
  return res;
}
```
