# Notes

These problems are nearly impossible unless you **observe certain facts** which are related to the properties and
behaviors of the input or some established mechanism for traversal.

A trivial example of this would be the property of sequence. If we have an array of integers, and we **observe they are sorted** we can
capitalize on that fact by implementing binary-search.

Another example would be traversing a tree, we can do so by updating a pointer and using it to populate a data-structure such as a `queue`
or a `stack` which observe opposite norms for `popping` and `pushing`.

## Linked Lists

Singly Linked:

- [ ] [reverse](linked-lists/reverse/README.md)
- [ ] [merge](linked-lists/merge-sorted/README.md)
- [ ] [sort](linked-lists/reorder-list/README.md)
- [ ] [detect cycle](linked-lists/has-cycle/README.md)

Doubly Linked:

- [ ] [mutate a linked list](linked-lists/lru-cache/README.md)

Strategies:

- maintaing pointers
- returning the head of a new list
- using fast + slow pointers

## Two Pointers

- [ ] Easy: [isPalindrome](two-pointers/is-palindrome/README.md)
- [ ] Easy: [buyAndSellStock](two-pointers/buy-sell-stock/README.md)

## Stack

- [ ] Medium: [dailyTemperatures](stack/daily-temperatures/README.md)
      Good way to remember previous elements in an array.

## Binary Search

- [ ] Medium: [eatingBananas](binary-search/eating-bananas/README.md)

Anytime a solution is between two obvious minimum and maximums:

## Binary Tree

- [ ] Medium: [level order traversal](binary-tree/level-order-traversal/README.md)

## Backtracking

- The key in this case is to understand how we iteratively are building out the variations.
- Recursion is hard to concieve, but the best way to think about it is with a stack.

- [ ] Medium: [generate subsets](backtracking/subsets/index.js)
- [ ] Medium [combinations of a phone number](backtracking/combinations-of-a-phone-number/README.md)

## Trie/Prefix Tree

One thing I am really starting to see is the value of using a "cursor" like variable
to traverse through a data structure. We do this with tries, linked lists, and sort of
with trees?

It makes a lot of sense, given enough practice!

## Graphs: Adjacency List

[Video](https://neetcode.io/courses/dsa-for-beginners/31)
A lot of these problems (linked lists) are solved using pointers.
Take a look at this behavior of the `Map` datastructure in javascript:

![map.png](./js-map-pointers.png);

👆 This datastructure respects the reference of a variable allowing us to distinguish between equivalent
values stored under different references in memory.

- [BFS](graphs/islands-and-treasure/README.md)
- [BFS](graphs/rotting-oranges/README.md)

Union Find:

- [identify connected components in a graph](graphs/connected-components/README.md)
- [identify cycles or "redudnant connections" within a graph](graphs/redundant-connection/README.md)
