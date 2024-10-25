/**
 * @param {number[]} nums
 * @return {number}
 */
export const houseRobber = function (nums) {
  /**
        Approach
            - this is a combinatorial problem
            - we need to determine when to take the money or not
            - 
    */
  let last = 0,
    prev = 0;
  // [last, prev, current]
  for (let num of nums) {
    let current = Math.max(last + num, prev);
    last = prev;
    prev = current;
  }
  return prev;
};
