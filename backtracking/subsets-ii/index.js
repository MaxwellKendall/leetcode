/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var subsetsWithDup = function (nums) {
  const solution = [];
  nums.sort((a, b) => b - a);

  const populateSubset = (i, subset) => {
    if (i >= nums.length) {
      solution.push([...subset]);
      return;
    }
    // we're choosing to include the number at this branch
    subset.push(nums[i]);
    populateSubset(i + 1, subset);

    // were excluding the number at this branch
    subset.pop();
    // as well as any duplicates!
    while (i + 1 < nums.length && nums[i] === nums[i + 1]) {
      i += 1;
    }
    populateSubset(i + 1, subset);
  };

  populateSubset(0, []);

  return solution;
};
