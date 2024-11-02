Dynamic Programming is about defining "sub-problems" and a procedure to solve them dynamically based on the following optimizations:

1. Parameterized inputs
2. Caching the results of previous problems and answering the current problems by refering the cache
3. Only storing a partial

## Progressive Approach

Decision Tree -> Memoization -> DP

## Cache Shape: Hashmap

## Cache Shape: 2D Array/Grid/Matrix

Sometimes we can best represent the decision tree as a grid. Consider the following examples.

- [coin-change-ii](./coin-change-ii/README.md) where each cell represents the number of ways you can sum to a given amount (defined by the columns or x axis) using a given coin (defined by the rows or the y-axis)!['coin-change-ii'](./coin-change-ii/coin-change-ii.png)
- [unique-paths](./unique-paths/README.md)
- [interleaving-strings](./interleaving-string/README.md)

What's so important to note about the cache under this shape, is that often the
order in which the values are populated is necessary. This is why sometimes this
approach is referred to as `bottom-up` dynamic programming.

For example, in `interleaving-strings`, you can see that the value of the cell is
derived from the value of adjacent (below or to the right) cells. 
!['bottom-up grid cache'](./interleaving-string/bottom-up-grid-cache.png)

This is specifically true for the cell at `2,2` where the next sequential character (`b`) for either `s1` or `s2` could be used.
The value of this cell, then, must be based on the value of ajdacent cells.

It is also important to note that the value of each cell refers to the 