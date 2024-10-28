/**
 * @param {number[]} nums
 * @return {number}
 */
export const attempt = function (nums) {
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

  const computeProduct = (i, prev = null) => {
    if (i >= nums.length) return;

    const product = prev === null ? nums[i] : prev * nums[i];
    if (product > greatest) {
      greatest = Math.max(greatest, product);
      computeProduct(i + 1, product);
    } else if (prev !== null && prev > product) {
      // consider this next index as new start of next subarray
      computeProduct(i);
    } else {
      computeProduct(i + 1, product);
    }
  };

  computeProduct(0);

  return greatest;
};

const solution = (nums) => {
  let res = Math.max(...nums);
  let curMin = 1;
  let curMax = 1;

  for (const n of nums) {
    const tmp = curMax * n;
    curMax = Math.max(n * curMax, n * curMin, n);
    curMin = Math.min(tmp, n * curMin, n);
    res = Math.max(res, curMax);
  }
  return res;
};

export const maxProduct = solution;
