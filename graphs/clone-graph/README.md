[Leetcode](https://leetcode.com/problems/clone-graph/)
[Neetcode](https://neetcode.io/problems/clone-graph)


Create a deep copy of a given undirected graph, starting from a reference to a single node.

- The solution recursively traverses the original graph, and maintains a hashmap of the original nodes by their cloned counterparts to return early if a given node has already been cloned.

```javascript
function _Node(val, neighbors) {
   this.val = val === undefined ? 0 : val;
   this.neighbors = neighbors === undefined ? [] : neighbors;
};

/**
 * @param {_Node} node
 * @return {_Node}
 */
var cloneGraph = function(node) {
    const newNodesByOldNodes = new Map();

    const cloneNodes = (n) => {
        if (n === null) return null;
        const hasNode = newNodesByOldNodes.has(n)
        if (hasNode) {
            return newNodesByOldNodes.get(n);
        }
        const newNode = new _Node(n.val)
        newNodesByOldNodes.set(n, newNode);
        
        n.neighbors.forEach(nb => {
            newNode.neighbors.push(
                cloneNodes(nb)
            )
        })
        
        return newNode;
    }

    return cloneNodes(node);
};
```


