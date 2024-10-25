# [Leetcode](https://leetcode.com/problems/lru-cache/)

# [Neetcode](https://neetcode.io/problems/lru-cache)

@review Linked List: I do not understand this one. This is hard.

The solution is threefold:

1. use a hashmap for the cache;
2. the values in the hashmap are pointers to a linked list;
3. general pointers to nodes in the linked list which are (a) the least recently used node in the map, (b) the most recently used node in the map.

It is really cool to see these strategies coming together in a single problem.

#doubly-linked-list
#linked-list
#hashmap
