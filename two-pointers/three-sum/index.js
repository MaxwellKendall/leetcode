/**
 * @param {number[]} nums
 * @return {number[][]}
 */
export const mine = function (nums) {
  /**
        NOTES: 
            1. no duplicates suggests a hash key
            2. no detail about any sorting

        Steps: Brute force
            1. for each n
                a. perform for each n1; add n + n1
                b. perform for each n2; add n + n1 + n2
        
        Steps: Binary Search
            1. sort nums
            2. for each n: perform binary search with 0 as the target
    */

  const solution = [];
  const sorted = nums.sort((a, b) => a - b);
  const getZero = (i) => {
    let l = i + 1,
      r = sorted.length - 1;
    while (l <= r) {
      const sum = sorted[l] + sorted[r] + sorted[i];
      if (sum === 0) {
        solution.push([sorted[l], sorted[r], sorted[i]]);
        l += 1;
        r -= 1;
        while (l < r && sorted[l] === sorted[l - 1]) {
          l += 1;
        }
      }
      if (sum > 0) {
        r -= 1;
      } else {
        l += 1;
      }
    }
  };
  for (let i = 0; i < sorted.length; i++) {
    const num = sorted[i];
    if (sorted[i] > 0) break;
    if (i > 0 && sorted[i] === sorted[i - 1]) continue;
    getZero(i);
  }
  return solution;
};

const neetCode = (nums) => {
  nums.sort((a, b) => a - b);
  const res = [];

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > 0) break;
    if (i > 0 && nums[i] === nums[i - 1]) continue;

    let l = i + 1;
    let r = nums.length - 1;
    while (l < r) {
      const sum = nums[i] + nums[l] + nums[r];
      if (sum > 0) {
        r--;
      } else if (sum < 0) {
        l++;
      } else {
        res.push([nums[i], nums[l], nums[r]]);
        l++;
        r--;
        while (l < r && nums[l] === nums[l - 1]) {
          l++;
        }
      }
    }
  }
  return res;
};

export const threeSum = mine;

