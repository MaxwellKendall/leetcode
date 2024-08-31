# [Prompt](https://leetcode.com/problems/kth-largest-element-in-a-stream/)

Given a dynamic stream of numbers return the `Kth` largest.

## Notes
Here, we only need to store a maximum number of `K` values, in some kind of sorted order. If in ASC order, we
return the first item. If in DESC, we return the last item.

By implemenging a `minimum priority queue` we store a heap of size `K` and always return the front of the heap.