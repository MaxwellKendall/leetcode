/**
 * @param {number[]} nums
 * @return {number[][]}
 */
export const subsets = function (nums) {
  /**
        All possible subsets should be like a decision tree
        NOTES:
            - exclude duplicates
            - the subject of the operation should be the indecies, not the values
            - include an empty array

        Steps:
            - use a pointer which increments the greatest index (0, 1, 2, ...)
            - the decisions for each greatest index, i
                - [i]
                - [0-i]
                - [0:i-1, i]
                - [0:i-2, i]
    */

  const solution = [];
  const populateSubset = (i, subset = []) => {
    if (i >= nums.length) {
      solution.push([...subset]);
      return;
    }
    // case 1: adding the current index to the subest
    subset.push(nums[i]);
    populateSubset(i + 1, subset);

    // case 2: omitting the current index from the subset
    subset.pop();
    populateSubset(i + 1, subset);
  };

  populateSubset(0);

  return solution;
};
