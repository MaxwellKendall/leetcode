# [Prompt](https://leetcode.com/problems/subtree-of-another-tree/)

On this problem, we peform breadth first search in two cases. Once to determine if the two inputs are the same tree. Again to determine if the
two inputs are the same tree at some level beyond the root.

## What was this question starred?

I had trouble with this one. Specifically, I knew it was `bfs` so I just implemented a function called `bfs` to deterine the first case above. Then I tried
to refactor it to also handle the second case above.

The solution was to split those two cases into two functions. Keep in mind the principle of "let each function just do one thing" and that will help.

Also, keep in mind that `bfs` is an algorithm, not a generic function that can be just given that name. Naming functions algorithms is probably a bad
idea.