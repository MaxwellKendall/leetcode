/**
 * @param {number[]} cost
 * @return {number}
 */
export const memoization = function (cost) {
  /**
        NOTES:
            1. Very similar to the factorial problem.
            2. choosing the lower value of [0, 1] and returning it is not enough

        Steps:
            1. check the factorial for 0
            2. check the factorial for 1
            3. return minimum
    */
  const memo = [];
  const getCostForRemainingSteps = (step = 0) => {
    if (step > cost.length - 1) return 0;
    const costAtStep = cost[step];
    if (memo[step]) return memo[step];

    const nextSteps = Math.min(
      getCostForRemainingSteps(step + 1),
      getCostForRemainingSteps(step + 2)
    );

    memo[step] = costAtStep + nextSteps;
    return memo[step];
  };

  return Math.min(getCostForRemainingSteps(), getCostForRemainingSteps(1));
};

const memoizationPtTwo = (cost) => {
  // [10, 15, 20, 0]
  for (let i = cost.length - 3; i >= 0; i--) {
    cost[i] = cost[i] + Math.min(cost[i + 1], cost[i + 2]);
  }
  return Math.min(cost[0], cost[1]);
};

/**
 * WIP
 * This is like the ultimate optimization, where we just use two variables
 * to track the remaining cost of meeting the end of the array; one, for that
 * cost assuming one step from the current index; two, for the cost assuming
 * two steps from the current index (or something?) Need to come back to this.
 */
const dp = (cost) => {
  const totalCost = {};
  // [10, 15, 20]
  totalCost.one = 0;
  totalCost.two = 0;
  for (let i = cost.length - 1; i >= 0; i--) {
    const costAtStep = cost[i];
    console.log(
      { costAtStep, ...totalCost },
      typeof Object.values(totalCost)[0]
    );
    totalCost.one = costAtStep + Math.min(...Object.values(totalCost));
    totalCost.two = costAtStep + Math.min(...Object.values(totalCost));
  }

  return Math.min(...Object.values(totalCost));
};

export const minCostClimbingStairs = memoizationPtTwo;
