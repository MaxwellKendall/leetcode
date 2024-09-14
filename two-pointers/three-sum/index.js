/**
 * @param {number[]} nums
 * @return {number[][]}
 */
export const threeSum = function (nums) {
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
  for (let i = 0; i < sorted.length; i++) {
    if (sorted[i] > 0) break;
    if (i > 0 && sorted[i] === sorted[i - 1]) continue;
    let l = i + 1,
      r = sorted.length - 1;
    while (l < r) {
      const sum = sorted[l] + sorted[r] + sorted[i];
      if (sum === 0) {
        solution.push([sorted[l], sorted[r], sorted[i]]);
        l += 1;
        r -= 1;
        while (l < r && sorted[l] === sorted[l - 1]) {
          // no duplicate triplets, in every case "l" is the first value to be summed.
          l += 1;
        }
      } else if (sum > 0) {
        r -= 1;
      } else {
        l += 1;
      }
    }
  }
  return solution;
};
