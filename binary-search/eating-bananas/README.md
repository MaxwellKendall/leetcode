# [Prompt](https://leetcode.com/problems/koko-eating-bananas/)

This is another variant on binary search.

The key to detecting a binary serach problem is where you have obvious minimum and maximum values to consider. Here are my original notes
where I never thought to use binary search, but it was clearly an option: 

```javascript
/**
        NOTES:
            1. each element represents the size of the pile of bananas
            2. what is the minimum number of bananas koko can eat per hour to finish them all?
            3. she likes to eat slow

        Examples:
            [ 3  6  7  11  ] bananas; 8hrs; 4 bph
        
        Questions:
            how many times can she eat from each pile?
                -> 2 (# of piles / hours to eat) (hrs is always gte piles)
            what is the biggest pile?
                -> 11
            will sorting help?
                -> maybe?
            what if you start with the largets?
            what if you start with the smallest?
              -> if you cannot finish, increment
              -> if you can finish, decrement
                -> this would work, but would be n^2
            WHAT ABOUT BINARY SEARCH YOU DUMBDUMB:?
            - O(n log n)
    */
```