[Leetcode](https://leetcode.com/problems/house-robber/)
[Neetcode](https://neetcode.io/problems/house-robber)

Understanding this problem serves as a foundation for understanding a bunch of dynamic programming problems.

```javascript
/**
 * @param {number[]} nums
 * @return {number}
 */
export const solution = function (nums) {
  /**
    Reduce this problem to a sub-problem

    Given three integers: last, prev, current
    Determine what combination is most profitable:
        - last + currrent OR
        - prev

    The "previous" variable is a reliable return because each variable is 
    cumulative and this value represents the last solution.
  */
  let last = 0,
    prev = 0;
  for (let num of nums) {
    let solution = Math.max(last + num, prev);
    last = prev;
    prev = solution;
  }
  return prev;
};
```

#dp
