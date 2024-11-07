/**
 * @param {number[]} gas
 * @param {number[]} cost
 * @return {number}
 */
const bruteForce = function (gas, cost) {
  // inTank = 0
  // inTank += gas[i]
  // inTank -= cost[i + 1]
  // for each index, go through the entire array (n^2)
  // gas = [1, 2, 3, 4, 5]
  // cost= [3, 4, 5, 1, 1]
  const n = gas.length;

  for (let i = 0; i < n; i++) {
    let inTank = gas[i],
      stops = 1,
      prevStop = -1;
    while (inTank > 0 && stops <= n) {
      const nextStop = i + stops >= n ? i + stops - n : i + stops;
      inTank -= prevStop > -1 ? cost[prevStop] : 0;
      inTank += gas[nextStop];
      prevStop = nextStop;
    }
    if (stops >= n && inTank > 0) {
      return i;
    }
  }
  return -1;
};

export const greedy = function (gas, cost) {
  const gasSum = gas.reduce((acc, curr) => acc + curr, 0);
  const costSum = cost.reduce((acc, curr) => acc + curr, 0);
  if (costSum > gasSum) return -1;
  const n = gas.length;
  let inTank = 0;
  let solution = 0;
  for (let i = 0; i < n; i++) {
    inTank += gas[i] - cost[i];
    if (0 > inTank) {
      inTank = 0;
      solution = i + 1;
      continue;
    }
  }
  return solution;
};

export const canCompleteCircuit = bruteForce;
