/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
export const maxConsecutiveOnes = function (nums, k) {
  /**
   * Steps:
   * 1. iterate over each num
   * 2. initiate currentStreak
   * 3. while (currentStreak < nums[:i].length - 1 && swaps < k)
   * 4. use swap if not 0, otherwisecount consecutive 1s
   * 3. set solution = Math.max(current, max)
   * 4. increment starting point
   */
  let solution = 0;
  if (k >= nums.length) return k;
  for (var i = 0; i < nums.length; i++) {
    let swaps = 0;
    let currentStreak = 0;
    while (currentStreak + i < nums.length && swaps <= k) {
      const needsSwap = nums[i + currentStreak] === 0;
      const swapsAreAvailable = k - swaps > 0;
      if (!needsSwap) {
        currentStreak += 1;
      } else if (needsSwap && swapsAreAvailable) {
        swaps += 1;
        currentStreak += 1;
      } else if (needsSwap && !swapsAreAvailable) {
        swaps += 1; // this is to exit the while loop
      }
      const isCurrentStreakUnBeatable =
        currentStreak + (nums.length - currentStreak + i + 1) < solution;
      if (isCurrentStreakUnBeatable) swaps = k + 1;
    }
    solution = Math.max(currentStreak, solution);
  }
  return solution;
};
