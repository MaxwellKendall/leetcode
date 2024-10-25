[Neetcode](https://neetcode.io/problems/coin-change)
[Leetcode](https://leetcode.com/problems/coin-change/description/)

@review dp

# Solution
```javascript
export function coinChange(coins, amount) {
  /**
   * NOTE:
   * dp is a cache where dp[i] = <numberOfCoins> for amount i
   */
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0; // 0 coins to get amount 0

  for (let i = 1; i <= amount; i++) {
    for (let j = 0; j < coins.length; j++) {
      if (coins[j] <= i) {
        dp[i] = Math.min(dp[i], 1 + dp[i - coins[j]]);
      }
    }
  }
  return dp[amount] > amount ? -1 : dp[amount];
}
```

# Initial Solution (Garbage)
```javascript
/**
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
var coinChange = function(coins, amount) {
    /**
        Return the fewest number of coins possible which sum to the amount
        Return - 1 if it is impossible to sum to the given amount

        Approach:
            1. for each coin
                - pay(decrementAmount, targetAmount) : [outstandingAmount, coinsUsed]
                    - outstandingAmount === 0 || coin > outstandingAmount
                        - add to cache + return
                    - else, reduce outstandingAmount + increment coinsUsed + recurse
            2. What is the stop condition?
                - amount <= 0
        
        Examples:
            A:  
                Input: [1, 2, 6] 11
                    11 - 6 = 5  (1x 6)
                    5 - 4  = 1  (2x 2)
                    1 - 1  = 0  (1x 1)
    */
    const cache = {} // { coin: [outstandingAmount, coinsUsed]}

    const reduceAmountWithCoin = (coin, target, usedTimes) => {
        if (target === 0 || coin > target) {
            const solution = [target, usedTimes]
            cache[coin] = solution
            return solution;
        }
        return reduceAmountWithCoin(coin, target - coin, usedTimes + 1);
    }

    for (let i = 0; i < coins.length; i++) {
        const coin = coin[i];
    }
};
```