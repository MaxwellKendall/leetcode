[Leetcode](https://leetcode.com/problems/house-robber/)
[Neetcode](https://neetcode.io/problems/house-robber)

Understanding this problem serves as a foundation for understanding a bunch of dynamic programming problems.

```javascript
/**
 * @param {number[]} nums
 * @return {number}
 */
var houseRobber = function (nums) {
  /**
        Approach
            - this is a combinatorial problem
            - we need to determine when to take the money or not
            - 
    */
  let last = 0,
    prev = 0;
  // [last, prev, current]
  for (let num of nums) {
    let current = Math.max(last + num, prev);
    last = prev;
    prev = current;
  }
  return prev;
};
```

#dp
