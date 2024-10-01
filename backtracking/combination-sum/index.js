/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
export const combinationSum = function (candidates, target) {
  const solution = [];
  const getSum = (i, subset, total) => {
    if (i >= candidates.length || total > target) return;
    if (total === target) {
      solution.push([...subset]);
      return;
    }

    // here, we make the decision to add the current number + enable future decision to add the current number again
    subset.push(candidates[i]);
    getSum(i, subset, total + candidates[i]);

    subset.pop();

    // here, we exclude future decision to add the current number again
    getSum(i + 1, subset, total);
  };
  getSum(0, [], 0);
  return solution;
};
