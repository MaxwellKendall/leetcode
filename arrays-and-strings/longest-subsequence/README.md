# [Prompt](https://leetcode.com/problems/longest-consecutive-sequence/) 

The solution to this is easy if you sort the array and use two pointers to count the 
sequences.

That, however, would be super-linear O(n log n). The linear solution O(n) is very clever.

We start with the following observation:
> Every sequence begins with the case where n - 1 is not in the array.

With this obesrvation, we target this case, and only attempt to count the sequences from there. 
That way, we ignore all numbers that are a part of a sequence.
