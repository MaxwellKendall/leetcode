Dynamic programming defines "sub-problems" and implements a procedure to solve them dynamically based on the following optimizations:

### Optimizations

1. Parameterized inputs
2. Persisting answers to previous problems in a cache
   a. Deducing a new answer from a previous answer stored in cache.
3. Only storing a partial cache
   a. Requires writing the cache in an intentional order (bottoms-up)

## Progressive Approach

- Decision Tree: Recursion
- Cache: Don't repeat the same problems over and over again
- Dynamic Programming: Write the cache in a specific order and use previous answers to deduce the current.

If you're able to build a decision tree, you can likely turn that into a "brute-force" soltuion
via optimization 1.

The next step is to implement a cache and eliminate repetitive computations.

The final step is to optimize that cache by writing it in the optimal order and using it to answer new
problems.

## Cache Shape: Hashmap

This is pretty straight forward and counts as a passing solution in some cases. The draw back here is that
dynamic programming is typically understood to be equivalent to memoization. It's a specific kind of
memoization where two things are true:

1. The answer to a current problem is deduced from an answer to a previous problem (Optimization 2)
2. The "memo" or cache we use for deduction is not necessary to keep for every problem.

This is where we go to the next `cache shape` and see the "bottoms-up" approach of using a cache
which meets these two criteria above. In it, we have to highlight the very important observation that
**the order in which we build and read the cache is vital**.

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
