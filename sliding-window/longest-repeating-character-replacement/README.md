# [Prompt](https://leetcode.com/problems/longest-repeating-character-replacement/)

Steps:
    1. Identifiy the most frequent character in a window
    2. Get the "needed swaps" for the window to be valid
        a. That is, the length of the window, minus the count of most frequent character 
    3. While "needed swaps" exceeds the allowed swaps
        a. shift the left pointer
        b. decrement the value of the left pointer in the count map