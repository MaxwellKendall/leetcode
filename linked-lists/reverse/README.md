# [Prompt](https://leetcode.com/problems/reverse-linked-list/description/)

Talking through this really helps me understand what a LL data structure really is.

Important components of a LL are the `head` and the `tail`. By definition, the `tail` of a linked list is one whose `.next` value is `null`.

So this task is basically just overwriting the `.next` value for each node. The `head` becomes the tail. So we know on the first iteration, the `.next` value should be `null`.
Subsequent node's `.next` should be set to the previous node. So the task really becomes maintaining the mutable `previous` value.
