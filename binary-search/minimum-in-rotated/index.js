/**
 * @param {number[]} nums
 * @return {number}
 */
const linearSolution = function (nums) {
  /**
    This one is pretty easy. While the left pointer is > right pointer, we are rotated.

    Once the l < r, we have the true beginning of the sorted array
*/
  let l = 0,
    r = nums.length - 1;
  while (nums[l] > nums[r]) {
    l += 1;
  }
  return nums[l];
};

export const binarySearch = (nums) => {
  let l = 0,
    r = nums.length - 1;
  let solution = Infinity;

  while (l <= r) {
    const mid = Math.floor((l + r) / 2);
    if (nums[mid] > nums[r]) {
      // we are in the rotated part of the array
      // search to the right!
      l = mid + 1;
    } else {
      // we are in the sorted part of the array
      // search to the left!
      r = mid - 1;
    }
    solution = Math.min(solution, nums[mid]);
  }
  return solution;
};

export const findMin = binarySearch;
