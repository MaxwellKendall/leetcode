/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
const recursive = function (nums, target) {
  const dfs = (i, total) => {
    if (i === nums.length) {
      return total === target ? 1 : 0;
    }
    return dfs(i + 1, total + nums[i]) + dfs(i + 1, total - nums[i]);
  };
  return dfs(0, 0);
};

const memoized = function (nums, target) {
  const cache = new Map();

  const dfs = (i, total) => {
    const key = `${i}:${total}`;
    if (cache.has(key)) {
      return cache.get(key);
    }
    if (i === nums.length) {
      return total === target ? 1 : 0;
    }
    const result = dfs(i + 1, total + nums[i]) + dfs(i + 1, total - nums[i]);
    cache.set(key, result);
    return result;
  };

  return dfs(0, 0);
};

export const findTargetSumWays = memoized;
