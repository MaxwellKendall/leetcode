var dp = function (nums) {
  // minimum # of steps to get to the end of the array
  const dp = Array.from({ length: nums.length }).fill(Infinity);
  dp[dp.length - 1] = 0;

  for (let i = nums.length - 2; i >= 0; i--) {
    const greatestIndex = i + nums[i];
    for (let j = i; j <= greatestIndex; j++) {
      if (j >= dp.length) {
        dp[i] = Math.min(dp[i], j - i);
      } else {
        dp[i] = Math.min(dp[i], 1 + dp[j]);
      }
    }
  }

  return dp[0];
};

var greedy = function (nums) {
  let solution = 0,
    l = 0,
    r = 0;
  
  // until we reach the second to last item in the array
  while (r < nums.length - 1) {
    let farthest = 0;
    for (let i = l; i <= r; i++) {
      farthest = Math.max(farthest, i + nums[i]);
    }
    l = r + 1;
    r = farthest;
    solution++;
  }

  return solution;
};

export const jump = greedy;
