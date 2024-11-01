[Leetcode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/)

@review dp just uses caching

This reminds me of just like a good "manage state" problem.

```javascript
/**
 * @param {number[]} prices
 * @return {number}
 */
export const solution = function (prices) {
  const cache = new Map();

  const dfs = (i, isBuying) => {
    if (i >= prices.length) return 0;

    const key = `${i}-${isBuying}`;
    if (cache.has(key)) {
      return cache.get(key);
    }

    const cooldown = dfs(i + 1, isBuying);
    if (isBuying) {
      const buyToday = dfs(i + 1, !isBuying) - prices[i];
      cache.set(key, Math.max(buyToday, cooldown));
    } else {
      const sellToday = dfs(i + 2, !isBuying) + prices[i];
      cache.set(key, Math.max(sellToday, cooldown));
    }
    return cache.get(key);
  };

  return dfs(0, true);
};
```
