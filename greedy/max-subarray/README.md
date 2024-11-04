[Leetcode](https://leetcode.com/problems/maximum-subarray/description/)
[Neetcode](https://neetcode.io/problems/maximum-subarray)

@todo review [Kadane's algorithm](https://neetcode.io/courses/advanced-algorithms/0)
@todo implement solution

```javascript
    let max = nums[0], curSum = 0;
    for (const num of nums) {
        if (curSum < 0) {
            // previous value was a negative
            curSum = 0;
        }
        curSum += num;
        max = Math.max(max, curSum);
    }

    return max;
```

Brute force, generate every subarray, would be cubic:
!['brute-force'](./brute-force.png)

```javascript
// O(n^3)
    for (let i = 0; i < nums.length; i++) {
        const subarr = [nums[i]];
        // for each item, generate all subarrays
        for (let j = i; j < nums.length; j++) {
            subarr.push(j)
        }
        sum = subarr.reduce((acc, n) => acc + n, 0)
    }
```

The key insight here is just to set a flag when the previous value is negative

