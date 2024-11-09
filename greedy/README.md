Most of these "greedy" problems involve observing a key insight
and instead of storing a bunch of cache, or making a bunch of 
recursive calls, we make an optimization realted to this insight. An example of this would be [jump-game](./jump-game/README.md) where you can see the brute-force, memozied, dp, and greedy implementations.

## [Kadane's algorithm](https://neetcode.io/courses/advanced-algorithms/0)
- [Find the largest sum of contiguous elements within an array](./max-subarray/index.js)

- A variation on this would result in a sliding-window technique where
we just update the return from the sum to the indecies of the 
sub-array which result in that sum. Here, we would formally use the 
sliding-window technique.

