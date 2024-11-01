[Leetcode](https://leetcode.com/problems/target-sum/)
[Neetcode](https://neetcode.io/problems/target-sum)

@todo implement solution

NOTE: was able to diagram this successfully with a decision tree, which is good.

```javascript
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var findTargetSumWays = function (nums, target) {
  /**
        call each index
        - recursively use + or -
        - set a cache for each return
    */
  const cache = new Map();
  let solution = 0;

  const dfs = (i, runningTotal) => {
    if (i >= nums.length) {
      return runningTotal === target ? 1 : 0;
    }
    const positiveKey = `+${i}`;
    const negativeKey = `-${i}`;

    if (positiveKey in cache) {
      solution += cache[positiveKey];
    }
    if (negativeKey in cache) {
      solution += cache[negativeKey];
      return;
    }
    const negative = runningTotal + nums[i] * -1;
    const positive = runningTotal + nums[i];

    cache[negativeKey] = dfs(i + 1, negative);
    cache[positiveKey] = dfs(i + 1, positive);

    return cache[negativeKey] + cache[positiveKey];
  };

  dfs(0, 0);
  return solution;
};
```
