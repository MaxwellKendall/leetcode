# Sliding Window

Sliding window is an optimization technique which often incorporates all the elements of array / string optimization:
    - utilization of a supplementary data structure (ie, set, hash map etc...)
    - while loops
    - two pointers
    - for loops

In many cases, you will see all of the above mechanisms present in a classic "sliding window" problem.

## The State of a Window
We expand the window when the state is valid, we truncate the window when it is not valid. 

To truncate a window, we increment the left pointer. To expand a window, we increment the right poitner.
Truncation often occurs within a `while` loop whereas expansion occurs within a for loop.