# [Prompt](https://leetcode.com/problems/longest-repeating-character-replacement/)

Here again we are keeping track of the size of a given window. The key is around specifying the conditions where that window is "valid" and when to 

Steps:
    1. Identifiy the most frequent character in a window
    2. Get the "needed swaps" for the window to be valid
        a. That is, the length of the window, minus the count of most frequent character 
    3. While "needed swaps" exceeds the allowed swaps
        a. shift the left pointer
        b. decrement the value of the left pointer in the count map