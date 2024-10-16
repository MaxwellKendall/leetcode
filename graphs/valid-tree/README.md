[Neetcode](https://neetcode.io/problems/valid-tree)
[Leetcode](https://leetcode.com/problems/graph-valid-tree/description/)

> Trees do not have loops whereas graphs do

@TODO graphs: implement solution

```javascript
const alidTree(n, edges) {
        /**
         * This question is basically find a cycle
         *
         * If two nodes point to the same node, we have a cycle
         *
         * Map: [node]: [descendents...]
         *
         * new set()
         * loop: node n
         *    if n in set return false
        *           for desc of n
         *              loop(n set)
         *          set.clear
         *    return true
         */
        const map = new Map();
        for (let i = 0; i < n; i++) {
            const [parent, child] = edges[i];
            if (!map.get(parent)) {
                map.set(parent, []);
            }
            map.get(parent).push(child);
        }

        const validateUniqueDescendents = (node, cycle) => {
            if (cycle.has(node)) return false;
            const descendents = map.get(node);
            if (!descendents.length) return true;
            for (let n of descendents) {
                if (!validateUniqueDescendents(n, cycle)) return false;
            }
            cycle.add(node);
            return true;
        }

        const cycle = new Set();
        for (let i = 0; i < n; i++) {
            const [parent] = edges[i];
            cycle.add(parent);
            const descendents = map.get(parent);
            for (let j = 0; j < descendents.length; j++) {
                validateUniqueDescendents(descendents[j], cycle)
            }
            cycle.clear();
        }
        return true;
    }
```
