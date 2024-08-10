/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
export const maxOperations = function (nums, k) {
  /**
   * Steps:
   * 1. sort the array
   * 2. start from l, r
   * 3. while (r > l)
   * 4. while (r < k) decrement r
   * 5. perform sum
   * 6. if sum > k; decrement r
   * 7. if k > sum; increment l
   * 8. if sum === k; decrement r + increment l, increment counter
   */
  let solution = 0;
  const sorted = nums.sort((a, b) => a - b);
  let [l, r] = [0, sorted.length - 1];
  while (sorted[r] > k) {
    r = r - 1;
  }
  while (l < r) {
    const sum = sorted[l] + sorted[r];
    if (sum > k) {
      r = r - 1;
    } else if (sum === k) {
      solution = solution + 1;
      r = r - 1;
      l = l + 1;
    } else {
      // sum is less than k
      l = l + 1;
    }
  }
  return solution;
};
