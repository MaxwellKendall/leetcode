# [Prompt](https://leetcode.com/problems/daily-temperatures/)

This is a great beginner friendly stack problem. You can see in my initial attempt, I try to memoize the data I need
in an O(n) hash map. This is not the right approach.

Instead of a hash map, we can use a stack to solve this problem.

The way we do this is by incrementally using the stack, and populating the output array from the stack.