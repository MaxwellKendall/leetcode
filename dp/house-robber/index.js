/**
 * @param {number[]} nums
 * @return {number}
 */
export const solution = function (nums) {
  /**
    Reduce this problem to a sub-problem

    Given three integers: last, prev, current
    Determine what combination is most profitable:
        - last + currrent OR
        - prev

    The "previous" variable is a reliable return because each variable is 
    cumulative and this value represents the last solution.
  */
  let last = 0,
    prev = 0;
  for (let num of nums) {
    let solution = Math.max(last + num, prev);
    last = prev;
    prev = solution;
  }
  return prev;
};

var brokenDoesntWork = function (nums) {
  let solution = 0,
    last = 0,
    prev = 0,
    i = 0;
  while (i <= nums.length) {
    const current = nums.length === i ? 0 : nums[i];
    const take1 = last + current;
    const take2 = prev;
    if (take1 >= take2) {
      // we have to skip the next i here
      solution += current;
      last = prev;
      prev = take1;
      i += 2; // doing this means prev is stale!
    } else {
      last = prev;
      prev = take1;
      i++;
    }
  }

  return solution;
};

export const houseRobber = solution;
