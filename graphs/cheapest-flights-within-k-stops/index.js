export const solution = (n, flights, src, dst, k) => {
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
};

export const initialAttempt = (n, flights, src, dst, k) => {
  /**
        Approach:

        1. Build an adjacency list:
            - { node: [ { dest, cost }]}
        2. Find all paths from src to dest of k - 1 length
        3. 
     */
  const adjacencyList = flights.reduce((obj, [src, dest, cost]) => {
    const rtrn = { ...obj };
    if (!rtrn[src]) {
      rtrn[src] = [];
    }
    rtrn[src].push({ dest, cost });
    return rtrn;
  }, {});

  const findAllPaths = (src, dest, remainingStops) => {
    if (src === dest) return 0;
    if (remainingStops === 0) return Infinity;
    let solution = Infinity;
    for (let stop of adjacencyList[src] || []) {
      solution = Math.min(
        solution,
        stop.cost + findAllPaths(stop.dest, dest, remainingStops - 1)
      );
    }
    return solution;
  };

  const solution = findAllPaths(src, dst, k + 1);
  if (solution === Infinity) return -1;
  return solution;
};
