/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
export const combinationSum2 = function (candidates, target) {
  /**
        - Can only use each element one time
        - no duplicate combinations

        - All inputs are positive
        - Given a sorted array, we can ignore the right side of the array which is gt the target
        - 
    */

  const solution = [];
  candidates.sort((a, b) => a - b);

  const populateSet = (start, subset, total) => {
    if (total === target) {
      solution.push([...subset]);
      return;
    }
    if (
      candidates[start] > target ||
      total > target ||
      start > candidates.length
    )
      return;

    // here, we choose the current number from consideration
    const n = candidates[start];
    subset.push(n);
    populateSet(start + 1, subset, total + n);

    // here, we exclude the current number from consideration even if its at a different index
    subset.pop();
    let secondStart = start + 1;
    while (
      secondStart < candidates.length &&
      candidates[start] === candidates[secondStart]
    ) {
      secondStart += 1;
    }
    populateSet(secondStart, subset, total);
  };
  populateSet(0, [], 0);
  return solution;
};
