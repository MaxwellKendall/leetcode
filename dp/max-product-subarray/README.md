[Leetcode](https://leetcode.com/problems/maximum-product-subarray/)
[Neetcode](https://neetcode.io/problems/maximum-product-subarray)

@review dp

```javascript
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function (nums) {
  /**
        Approach:
            - Look at current index, multiply

            fn(l, r, prev = 1)
                product = prev * r,
                sol = mat.max(prev * r, )
                if (sol === product) {
                    arr = nums.slice(l, r + 1)
                }
                fn(l, r+1, product)
    */
  let greatest = Math.min(...nums);

  const computeProduct = (i, prev = 1) => {
    if (nums.length > i) return;

    const product = prev * nums[i];
    if (product > greatest) {
      greatest = Math.max(greatest, product);
      computeProduct(i + 1, product);
    } else if (prev > product) {
      // reset and look for next subarray
      computeProduct(i + 1);
    } else {
      computeProduct(i + 1, product);
    }
  };

  computeProduct(0);

  return greatest;
};
```
#kadanes https://neetcode.io/courses/advanced-algorithms/0
