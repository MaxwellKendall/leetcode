/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
export const search = function (nums, target) {
  /**
        Binary search within a rotated array.
        This affects the conditional logic and determination of which side
        of the array to look at.

        [0,1,2,4,5,6,7]
        [4,5,6,7,0,1,2]

        In the rotated portion of the array:
            - right is to find the smallest
            - left is to find the greatest

        Comparisons:
            - inRotatedArray: mid > right
            - isLeftWorthSearching: l > target

        What does mid compared with l tell us?
            - if mid > l, 
        
        Rotated portion logic:
            - mid < target
                check isRightWorthSearching
                    ---> if it is, search there
                    ---> else search left
            - mid > target
                - check isLeftWorthSearching
                ---> if it is, search there
                ---> else, search right
        
        Non-rotated logic:
            - mid > target; search left
            - mid < target; search right
    */

  let l = 0,
    r = nums.length - 1;

  while (l <= r) {
    const mid = Math.floor((l + r) / 2);
    if (nums[mid] === target) {
      return mid;
    }
    const inRotatedSubArray = nums[mid] > nums[r];
    if (nums[mid] > target) {
      // look for the smaller elements relative to mid
      if (inRotatedSubArray) {
        const canIgnoreLeft = nums[l] > target; // even the smallest number in the left-subarray is not small enough!
        if (canIgnoreLeft) {
          l = mid + 1;
        } else {
          r = mid - 1;
        }
      } else {
        r = mid - 1;
      }
    } else {
      // look for the greater elements relative to mid
      if (!inRotatedSubArray) {
        const canIgnoreRight = nums[r] < target;
        if (canIgnoreRight) {
          r = mid - 1;
        } else {
          l = mid + 1;
        }
      } else {
        l = mid + 1;
      }
    }
  }

  return -1;
};
