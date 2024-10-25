export function coinChange(coins, target) {
  /**
   * NOTE:
   * dp is a cache where dp[i] = <numberOfCoins> for amount i
   */
  const dp = new Array(target + 1).fill(Infinity);
  dp[0] = 0; // 0 coins to get amount 0

  for (let amount = 1; amount <= target; amount++) {
    for (const coin of coins) {
      const outstandingAmount = amount - coin;
      if (outstandingAmount >= 0) {
        dp[amount] = Math.min(dp[amount], 1 + dp[outstandingAmount]);
      }
    }
  }
  return dp[target] > target ? -1 : dp[target];
}
