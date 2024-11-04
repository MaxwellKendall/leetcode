/**
 * @param {number[]} nums
 * @return {number}
 */
export function maxSubArray(nums) {
  let max = nums[0],
    curSum = 0;
  for (const num of nums) {
    if (curSum < 0) {
      // previous value was a negative
      curSum = 0;
    }
    curSum += num;
    max = Math.max(max, curSum);
  }

  return max;
}
