[Leetcode](https://leetcode.com/problems/redundant-connection/)
[Neetcode](https://neetcode.io/problems/redundant-connection)

@review union-find
@TODO graphs: implement solution

Algorithm used: [Union Find](https://neetcode.io/courses/advanced-algorithms/7)

```javascript
/**
 * @param {number[][]} edges
 * @return {number[]}
 */
var findRedundantConnection = function(edges) {
    /**
        Find the edge which creates a cycle
    
        Assumptions:
            1. this is an undirected graph
            2. ** only one edge exists which creates the cycle
                - this isnt so. There could be more than one and we're supposed to return the one that occurs last in the input

        Approach
            1. declare parents/rank array
            2. implement find function to get the current nodes "root-parent" or highest-ancestor
            3. implement union function to mutate parent array
                a. based on rank, update the nodes parent
                b. if mutation ocurred, return -1
                c. otherwise, return 0
            4. iterate through edges, calling union()
            5. If current nodes are already united under a single parent, return edge
    */
        const parents = Array.from({ length: edges.length }, (_, i) => i); // each node is its own parent
        const rank = Array.from({ length: edges.length }, () => 1); // each node has a rank of 1

        const find = (n) => {
            let result = n;

            // if the parent of n is not itself, find the greatest ancestor
            while(result !== parents[result]) {
                parents[result] = parents[parents[result]]; // update parent to be the grand-parent, if any
                result = parents[result]; 
            }

            return result;
        }
        

        const union = (n1, n2) => {
            const parent1 = find(n1);
            const parent2 = find(n2);

            // n1 + n2 already united under same ancestor
            if (parent1 === parent2) return false;
            
            // unite n2 under n1
            if (rank[parent1] > rank[parent2]) {
                parents[parent2] = parent1;
                rank[parent1] += rank[parent2];
            } else {
                // unite n1 under n2
                parents[parent1] = parent2;
                rank[parent2] += rank[parent1];
            }

            return true;
        }

        let solution = edges.length;
        for (let [n1, n2] of edges) {
            const wereNodesUnitedUnderCommonAncestor = union(n1, n2);
            if (!wereNodesUnitedUnderCommonAncestor) return [n1, n2];
        }
    }
```

#union-find
