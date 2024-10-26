[Leetcode](https://leetcode.com/problems/house-robber-ii/description/)
[Neetcode](https://neetcode.io/problems/house-robber-ii)

@review dp

Over-complicated this with using mutable index-based variables. The solution was much easier
by just updating the input at the callsite.


```javascript
/**
 * @param {number[]} nums
 * @return {number}
 */
export const houseRobberII = function (nums) {
  const take = (arr) => {
    let last = 0,
      prev = 0;
    for (let n of arr) {
      const v = Math.max(last + n, prev);
      last = prev;
      prev = v;
    }
    return prev;
  };

  return Math.max(
    nums[0],
    // [1:n]
    take(nums.slice(1)),
    // [0:n-1]
    take(nums.slice(0, -1))
  );
};

```