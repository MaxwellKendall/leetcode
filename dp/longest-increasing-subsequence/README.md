[Leetcode](https://leetcode.com/problems/longest-increasing-subsequence/)

[Neetcode](https://neetcode.io/problems/longest-increasing-subsequence)

```javascript
const lengthOfLIS = function(nums) {
    const cache = new Array(nums.length).fill(1);
    for (let i = nums.length - 1; i >= 0; i--) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] < nums[j]) {
                cache[i] = Math.max(cache[i], 1 + cache[j])
            }
        }
    }
    return Math.max(...cache);
}
```