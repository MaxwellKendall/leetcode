/**
 * @param {number[]} nums
 * @return {number[]}
 */
export const productExceptSelf = function (nums) {
  /**
        NOTES:
            1. no division operator
        Steps:
            1. iterate through the array from left to right
            2. as you go, update the product of [0 : i) in a global variable
            3. in a new array, at i, update with the current value of the global var
            4. iterate through the array from right to left
            5. as you go, take the product of [nums.length -1 : i) and multiply it by the previous iterations product at that index
            6. in the array from step 3, at i - 1, update sum the existing value with the current value of the global var
    */
  let leftProduct = 1;
  let rightProduct = 1;
  const rtrn = [];
  for (let i = 0; i <= nums.length - 1; i++) {
    rtrn[i] = leftProduct; // excluding self!
    leftProduct *= nums[i];
  }
  for (let i = nums.length - 2; i >= 0; i--) {
    rightProduct *= nums[i + 1]; // exclusing self!
    rtrn[i] *= rightProduct;
  }
  return rtrn;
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
