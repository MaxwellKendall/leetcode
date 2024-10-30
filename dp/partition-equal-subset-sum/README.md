[Leetcode](https://leetcode.com/problems/partition-equal-subset-sum/)

@review dp
@review algorithm [Knapsack algorithm](https://neetcode.io/courses/advanced-algorithms/18)

```javascript
/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canPartition = function (nums) {
  const sum = nums.reduce((acc, num) => acc + num, 0);
  if (sum % 2 !== 0) {
    return false;
  }

  const target = sum / 2;
  let dp = new Set();
  dp.add(0);

  // going backwards
  for (let i = nums.length - 1; i >= 0; i--) {
    const nextDP = new Set();
    for (const t of dp) {
      /**
       * NOTE:
       * if a single entry equals our target
       * then we return true, as we know as a matter of
       * mathematical certainty the remaining array
       * (whatever it is) must sum to the other half
       */
      if (t + nums[i] === target) {
        return true;
      }
      nextDP.add(t + nums[i]);
      nextDP.add(t);
    }
    dp = nextDP;
  }
  return false;
};
```

#knapsack
