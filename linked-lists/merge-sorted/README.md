# [Prompt](https://leetcode.com/problems/merge-two-sorted-lists/) 

This one is classic. I've had this question in an interview before.

The answer relates to comfortably updating mutable variables which I call `cursors`. The real trick is returning the proper head of the new list. The way I do this is by creating
3 cursors, one for each list. But prior to creating the cursor for the new list, you have to declare the new list, as an immuatble variable, and then create a new mutable variable
which points at that one.

The whole subject of LL in JavaScript makes me think of the question of `pass by reference` versus `pass by value`. In JS, we pass by reference for objects. For all other value types,
we pass by value. 

Anyway, the whole "return the new linkedlist" requirement is difficult because you want to actually return `the head of the list`. All that to say the trickiest part of this problem for me
isn't iterating through the cursors and building the new list, it is returning the head of that new list.
