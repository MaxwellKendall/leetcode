/**
 * @param {number[]} prices
 * @return {number}
 */
export const bruteForce = function (prices) {
  /**
   * Questions to answer:
   * 1. is there a case where a (prices[i] - prices[i + n]) > 0
   * 1a. if no, return 0
   * 2. if yes, in which case is the difference greatest?
   * Steps
   * Brute force
   * 1. for each item in the array, find the biggest differential between it and items to the right
   */
  let solution = 0;
  for (const dayStr in prices) {
    const day = Number(dayStr);
    const purchasePrice = prices[day];
    const potentialSalePrices = prices.slice(day + 1);
    const profit = Math.max(...potentialSalePrices) - purchasePrice;
    solution = Math.max(solution, profit);
  }
  return solution;
};

export const optimized = function (prices) {
  /**
   * Questions to answer:
   * 1. is there a case where a (prices[i] - prices[i + n]) > 0
   * 1a. if no, return 0
   * 2. if yes, in which case is the difference greatest?
   * Optimizations
   * 1. memoization
   * 2. use pointers rather than iterating through the array
   *  [ 7 , 1 , 5 , 3 , 6 , 4 ]
   *    b   s
   *  [ 7 , 1 , 5 , 3 , 6 , 4 ]
   *        b   s
   *  [ 7 , 1 , 5 , 3 , 6 , 4 ]
   *        b       s
   *  [ 7 , 1 , 5 , 3 , 6 , 4 ]
   *        b           s
   *  [ 7 , 1 , 5 , 3 , 6 , 4 ]
   *        b               s
   */
  let solution = 0;
  let buyOnDay = 0,
    sellOnDay = 1;
  while (sellOnDay < prices.length) {
    const priceOnBuy = prices[buyOnDay];
    const priceOnSell = prices[sellOnDay];
    const profit = priceOnSell - priceOnBuy;
    solution = Math.max(solution, profit);
    if (priceOnSell < priceOnBuy) {
      buyOnDay = sellOnDay;
      sellOnDay = sellOnDay + 1;
    } else {
      sellOnDay += 1;
    }
  }
  return solution;
};

export const maxProfit = optimized;
