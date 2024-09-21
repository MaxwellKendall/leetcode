/**
 * @param {number[]} nums
 * @return {number[]}
 */
export const productExceptSelf = function (nums) {
  /**
        NOTES:
            1. input is always in asc order!

        STEPS:
            1. populate array going left to right, with "product except self" relative to the left positions in the array [0:i)
            2. mutate the array, going right to left, with "product except self" relative to the right positions in the array (i:n-1] * current value
    */

  let left = 1, right = 1;
  const solution = [];
  for (const num of nums) {
    solution.push(left);
    left *= num;
  }
  for (let i = nums.length - 1; i >= 0; i--) {
    solution[i] *= right;
    right *= nums[i];
  }
  return solution;
  /**
        nums: [1, 2, 3, 4]

        Part I: Going Left To Right
            First Iteration:
                currentProduct: 1
                rtrn: [1, 1]
                currentProduct: 2

            Second Iteration:
                currentProduct: 2
                rtrn: [1, 1, 2]
                currentProduct: 6
            
            Third Iteration:
                currentProduct: 6
                rtrn: [1, 1, 2, 6]

        Part II: Going Left To Right
            nums: [1, 2, 3, 4]
            rtrn: [1, 1, 2, 6]

            First Iteration:
                currentProduct: 4 
                rtrn: [8, 6]
                currentProduct: 12

            Second Iteration:
                currentProduct: 12
                rtrn: [12, 8, 6]
                currentProduct: 24
            
            Third Iteration:
                currentProduct: 24
                rtrn: [24, 12, 8, 6]
    */
};
