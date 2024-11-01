Dynamic Programming is about defining "sub-problems" and a procedure to solve them dynamically based on the following optimizations:
1. Parameterized inputs
2. Caching the results of previous problems and answering the current problems by refering the cache
3. Only storing a partial 

## Progressive Approach
Decision Tree -> Memoization -> DP 

## Cache Shape: Hashmap

## Cache Shape: 2D Array
Sometimes we can best represent the decision tree as a grid. Consider the following examples.

- [coin-change-ii](./coin-change-ii/README.md) where each cell represents the number of ways you can sum to a given amount (defined by the columns or x axis) using a given coin (defined by the rows or the y-axis)!['coin-change-ii'](./coin-change-ii/coin-change-ii.png)
- [unique-paths](./unique-paths/README.md)