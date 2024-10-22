[Leetcode](https://leetcode.com/problems/cheapest-flights-within-k-stops/description/)
[Neetcode](https://neetcode.io/problems/cheapest-flight-path)

```javascript
export function findCheapestPrice(n, flights, src, dst, k) {
  let prices = new Array(n).fill(Number.MAX_SAFE_INTEGER);
  prices[src] = 0;

  for (let i = 0; i <= k; i++) {
    const tmpPrices = [...prices];

    for (const flight of flights) {
      const s = flight[0];
      const d = flight[1];
      const p = flight[2];

      // dont update prices unless we're at a flight reachable from src
      if (prices[s] === Number.MAX_SAFE_INTEGER) continue;

      if (prices[s] + p < tmpPrices[d]) {
        tmpPrices[d] = prices[s] + p;
      }
    }

    // minimum price to reach each destination after i stops
    prices = tmpPrices;
  }

  return prices[dst] === Number.MAX_SAFE_INTEGER ? -1 : prices[dst];
}
```

#bellman-ford
#shortest-path
