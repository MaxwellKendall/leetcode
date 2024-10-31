Dynamic Programming is about identifying "sub-problems."

## Progressive Approach
1 Dimensional (Memoization): Decision Tree -> Memoization -> DP 
2 Dimensional (Tabluation): Grid 

## Summary
Many of these problems are a cumulative update of a cache. So we 
set the cache once, then iteratively and conditionally update it 
as we go along. For example, [here](longest-increasing-subsequence/README.md).

@TODO: Review
1. diagram problems using a decision tree
2. identify the variety of patterns in this domain

## Dynamic Programming
- These problems can be written out using a decision tree where every value in a set has to be computed
- Utilize a cache, deduce the answer of an unset key from a previously set key
