/**
 * @param {number[]} nums
 * @return {number}
 */
const decrementSum = function (nums) {
  /**
    NOTES
        1. using a sorted array makes this easier but probably isnt necessary
        2. we can come up with a sum and decrement
    
    Example 1: n = 6
        [0, 1, 2, 3, 4, 5] sum = 21
        21 - 5 = 16
        16 - 4 = 12
        12 - 3 = 9
        9 - 2 = 7
        7 - 1 = 6
        6 - 0 = 6
        
        return 6
    
    EDGE CASE:
        1. the missing number is 0

    Steps:
        1. sum all values in the range
        2. iterate through the array, decrementing sum
        3. if sum is 0, return whether 0 is included in the array (0 is part of the range!)
        4. ortherwise, return sum as the missing number
*/
  let num = nums.length;
  let sum = 0;
  while (num > 0) {
    sum += num;
    num = num - 1;
  }
  nums.forEach((num) => {
    sum -= num;
  });
  return sum;
};

const usingExclusiveOr = (nums) => {
  let missingNumber;
  for (let i = 1; i <= nums.length; i++) {
    missingNumber = nums[i] ^ i;
  }
  return missingNumber;
};

export const missingNumber = usingExclusiveOr;
