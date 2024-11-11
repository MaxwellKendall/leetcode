/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
export const merge = function (intervals) {
  const start = 0,
    end = 1;
  if (intervals.length <= 1) return intervals;
  const sortedIntervals = intervals.sort((a, b) => a[0] - b[0]);
  const solution = [sortedIntervals[0]];

  for (const interval of intervals) {
    const prev = solution[solution.length - 1];
    if (prev[end] >= interval[start]) {
      // overlap
      solution[solution.length - 1][end] = Math.max(prev[end], interval[end]);
    } else {
      solution.push(interval);
    }
  }

  return solution;
};
