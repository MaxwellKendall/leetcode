[Leetcode](https://leetcode.com/problems/coin-change-ii/description/)

Prompt: Excluding answers with the same order, given an amount and list of denominations, how many ways can we sum to the target?

@review dp

Example: amount = 5, coins = [1, 2, 5], answer = 4

Each cell represents how many ways you can sum to its column's target value, using all the coin at the current row,
plus the coins in the next rows.

Cache Shape is a 2D Grid: !['example'](./coin-change-ii.png)

## NOTE to self:

I think what's so hard for me to grasp here is the reliance upon the index of the arrays.

```javascript
export function change(amount, coins) {
  let dp = new Array(amount + 1).fill(0);
  dp[0] = 1;
  for (let i = coins.length - 1; i >= 0; i--) {
    const nextDP = new Array(amount + 1).fill(0);
    nextDP[0] = 1;

    for (let a = 1; a <= amount; a++) {
      nextDP[a] = dp[a];
      if (a - coins[i] >= 0) {
        nextDP[a] += nextDP[a - coins[i]];
      }
    }
    dp = nextDP;
  }
  return dp[amount];
}
```

#2d-dp
#dp
