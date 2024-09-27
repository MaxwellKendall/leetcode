# [Neetcode](https://neetcode.io/problems/binary-tree-from-preorder-and-inorder-traversal)

# [Leetcode](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/)

![example-1](./example-1.png)

This problem assumes you understand the paths of traversal. My understanding was:

- Pre-order: left, current, right `(3, 9, 20, 15, 7)` (this is actually correct in this trivial example)
- In-order: current, left, right `(9, 3, 20, 15, 7)`

Here are the correct paths:

- Pre-order: root, left subtree, right subtree `(3, 9, 20, 15, 7)` 
- In-order: left subtree, root, right-subtree `(9, 3, 15, 20, 7)`

We observe these facts to solve this problem as follows:
    1. Use `pre-order` traversal to tell us the root `(:0)`
    2. Use `in-order` tarversal to tell us the left and right sub-trees `(0:root),(root:length)`


