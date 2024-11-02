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
const memoized = function (nums, target) {
  const cache = new Map();

  const dfs = (i, total) => {
    const key = `${i}:${total}`;
    if (cache.has(key)) {
      return cache.get(key);
    }
    if (i === nums.length) {
      return total === target ? 1 : 0;
    }
    const result = dfs(i + 1, total + nums[i]) + dfs(i + 1, total - nums[i]);
    cache.set(key, result);
    return result;
  };

  return dfs(0, 0);
};
```
