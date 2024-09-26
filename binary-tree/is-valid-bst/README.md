# [Leetcode](https://leetcode.com/problems/validate-binary-search-tree/description/)
# [Neetcode](https://neetcode.io/problems/valid-binary-search-tree)

The categories of `lower` and `upper` bound are really helpful for a BST.

## What is a BST?

For every node, every descendent:
    - on the left: must be less than than itself
    - on the right: must be greater than itself

This is a recursive definition. So the problem arises when you have a tree who meets the above condition relative to node a (such as the root), but not node b (some descendent of the root such as 4 below):

![invalid-bst](./invalid-bst.png)

In this case, 4 meets its `upper bound` requirement arising from its immediate ancestor, but it fails to meet its `lower bound` requirement originating from the root node.