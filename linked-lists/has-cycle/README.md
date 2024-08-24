# [Prompt](https://leetcode.com/problems/linked-list-cycle/description/)

This one is solvable using two algorithms:

1. Using a hash map
2. Using "Floyd's Tortise and the Haire" two pointer implementation

Both are included. The reason why the slow/fast pointers works is because -- at most -- the difference between slow + fast will be `n - 1` where `n`
is the length of the list. Even in such a case, the fast pointer will catch up because slow is just going by one whereas fast is going by two.
