/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
export const withoutLeftAndRightPointers = function (nums, target) {
  /**
   * Steps:
   * this is a sorted array, so we can leverage that as follows
   * 1. Find the middle of the array
   * 2. Is that the target? If not, is that element greater or less than the target?
   * 3. If greater, look to the right and repeat the steps on that subset of the array
   * 4. If less, look to the left and repeat the steps on taht subset of the array
   */
  let middleIndex = Math.floor(nums.length / 2);
  const totalIndecies = nums.length - 1;
  // note what if its not in the array? this will be an infinite loop
  while (
    nums[middleIndex] !== target &&
    middleIndex <= totalIndecies &&
    middleIndex >= 0
  ) {
    if (middleIndex === 0 || middleIndex === totalIndecies) {
        middleIndex = -1;
    } else if (nums[middleIndex] > target) {
        // look to the left
        middleIndex = Math.floor(middleIndex / 2);
    } else {
        // look to the right
        middleIndex = middleIndex + Math.floor((totalIndecies - middleIndex) / 2);
    }
  }
  return middleIndex;
};

export const withLeftAndRightPointers = function (nums, target) {
  /**
    NOTES:
    1. binary search is where we make a "binary" decision about which part of the array to look at

    Steps
    1. first iteration, look at the whole array, pick the middle
    2. compare the middle to the target
    3. if middle is less than the target, look at the right half (larger) and repeat
    4. if middle is greater than the target, look at hte left half (smaller) and repeat
*/

  let l = 0, r = nums.length - 1;

  while (l <= r) {
    let mid = Math.floor((l + r) / 2);
    if (nums[mid] > target) {
      r = mid - 1;
    } else if (nums[mid] < target) {
      l = mid + 1;
    } else if (nums[mid] === target) {
      return mid;
    }
  }
  return -1;
}

export const search = withLeftAndRightPointers;