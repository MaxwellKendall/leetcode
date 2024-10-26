/**
 * @param {number[]} nums
 * @return {number}
 */
export const houseRobberII = function (nums) {
  const take = (arr) => {
    let last = 0,
      prev = 0;
    for (let n of arr) {
      const v = Math.max(last + n, prev);
      last = prev;
      prev = v;
    }
    return prev;
  };

  return Math.max(
    nums[0],
    take(nums.slice(1)),
    take(nums.slice(0, -1))
  );
};
