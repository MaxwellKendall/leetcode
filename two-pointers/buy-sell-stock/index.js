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
    NOTES:
    1. We want to find the greatest difference
    2. The list is not sorted
    3. You can only compare r - l and not l - r

    Steps:
    1. First question we need to answer is which day to buy
    2. second question we need to answer is when to change our minds
    3. how do we achieve this?
    4. on the first positive transaction, we buy
    5. as we iterate the array, we consider what would happen if we sold on that next day
    6. if we sold on that day, and its not more than if we sold on the current greatest profit day, we compare the buy price of the current day versus our current buy on day
    7. if it is less than that, we update our buy day
  */

  let greatestProfit = 0;
  let buyOn = 0,
    sellOn = buyOn + 1;

  while (sellOn < prices.length) {
    const buyAtPrice = prices[buyOn];
    const sellAtPrice = prices[sellOn];
    const profit = sellAtPrice - buyAtPrice;
    if (sellAtPrice < buyAtPrice) {
      buyOn = sellOn;
    }
    greatestProfit = Math.max(profit, greatestProfit);
    sellOn = sellOn + 1;
  }

  return greatestProfit;
};

export const maxProfit = optimized;
