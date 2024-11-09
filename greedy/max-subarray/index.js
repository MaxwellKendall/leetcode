/**
 * @param {number[]} nums
 * @return {number}
 */
// O(n^2)
const bruteForce = function (nums) {
  let max = nums[0];
  for (let i = 0; i < nums.length; i++) {
    let sum = 0;
    for (let j = i; j < nums.length; j++) {
      sum += nums[j];
      max = Math.max(max, sum);
    }
  }
  return max;
};

/**
 * @param {number[]} nums
 * @return {number}
 */
export function kadanes(nums) {
  let max = nums[0],
    curSum = 0;
  for (const num of nums) {
    curSum = Math.max(curSum + 0);
    curSum += num;
    max = Math.max(max, curSum);
  }
  return max;
}

export const maxSubArray = kadanes;
