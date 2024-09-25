# [Neetcode](https://neetcode.io/problems/level-order-traversal-of-binary-tree)

# [Leetcode](https://leetcode.com/problems/binary-tree-level-order-traversal/)

## Retro

I knew that using a queue was the correct approach, but I implemented the queue wrongly:

```javascript
// incorrect; this is how a stack dequeues
const enqueue = (el) => queue.unshift(el)
const dequeue = () => queue.shift();
// correct: first in first out
const enqueue = (el) => queue.push(el)l
const dequeue = () => queue.shift();
```

#bfs
#breadth-first-search
