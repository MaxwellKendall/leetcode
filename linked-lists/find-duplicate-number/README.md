# [Neetcode](https://neetcode.io/problems/find-duplicate-integer)
# [Leetcode](https://leetcode.com/problems/find-the-duplicate-number/submissions/1399595704/)

The constraints of this problem exclude (1) using a hashmap or (2) using sorting.

This requires us to concieve of the array as having values which are pointers to indecies in the array:

[1, 3, 4, 2, 2] 
![diagram](./example.png);

With this conception of the problem, we conclude this problem fits neatly into the category of `Linked List Cycle Detection`.

Now that we have that established, we can begin to implement a variation on the `fast/slow `pointer approach.

1. Identify first place of intersection where nums[slow] === nums[fast].
2. From here, we instantiate a second slow pointer at the begining of the array.
3. As we increment `slow` and `slow2`, their intersection point will be the start of the cycle.

Why is (3) true? Well, its a mathmatical formula. 

#fast-slow
#floyds-algorithm
#review