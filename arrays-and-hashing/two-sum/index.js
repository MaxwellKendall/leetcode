/**
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */

const optimal = function (nums, target) {
    const map = {}; // { [value]: <index> }
    for (let i = 0; i <= nums.length - 1; i++) {
      const desired = target - nums[i];
      if (map[desired] !== undefined) return [i, map[desired]];
      map[nums[i]] = i;
    }
};

export const twoSum = optimal;
