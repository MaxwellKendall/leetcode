# [Prompt](https://leetcode.com/problems/top-k-frequent-elements/submissions/1376839941/)

This one is interesting, because you could solve it using a Max heap, but that would require heapify and 
popping and pushing, which is potentially more expensive than the solution we have.

Heapfiy 1x: O(n) 
Pop Kx: O(K * log n)

Overall: n * log n (super linear as k could be the same as n in the worst case)

Understanding this trade-off with a heap is important!