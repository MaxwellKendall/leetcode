# [Neetcode](https://neetcode.io/problems/find-duplicate-integer)
# [Leetcode](https://leetcode.com/problems/find-the-duplicate-number/submissions/1399595704/)

## Why is this a Linked List problem?

We are given an array, and the constraints on the array suggest it should be interpreted as a linked list with a cycle.

    indecies: [ 0 , 1 , 2 , 3 , 4]
    values  : [ a , c , b , e , d]

    pointers: 0-2, 2-1, 1-4, 4-3

### How to conceive of an array as a linked list

    indecies: [ 0 , 1 , 2 , 3 , 4]
    values  : [ 1 , 2 , 3 , 4 , 1]

    > Assume the values are the `.next` pointer for the node. The `.next` value refers to another index in the array.

Now you can see that the duplicate value of `1` creates a cycle at index `1`.

## Why is this one so hard?

The reason this is so hard is beacuse we use the fast-slow alogrithm not only to report `yes/no` but to identify the specific origin of the cycle.
#fast-slow