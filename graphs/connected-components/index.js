export function countComponents(n, edges) {
       /**
        Implementation of the "Union Find" algorithm
        
        ASSUMPTIONS:
            1. each node in the array is labeled as an integer x where:
                x >= 0 &&
                x <= n - 1
                
                (this allows us to treat the indices of parents/rank as representative of nodes)
            2. each node is its own parent by default

        Steps:
            1. declare "parents" and "rank" arrays
            2. implement "find" function: given a node, find its "root-parent" or the node it is connected to with the greatest # of connected nodes/highest rank
            3. implement "union" function:
        */
        
        // ASSUMPTION/STEP 1:
        const parents = Array.from({ length: n }, (_, i) => i);
        const rank = Array.from({ length: n }, () => 1);

        // STEP 2:
        const findHighestRankingNodeInPath = (n) => {
            let cursor = n; // by default, each node is its own parent

            // stop condition: the node is its own parent
            while (cursor !== parents[cursor]) {
                /**
                 * NOTE:
                 * This is called "path compression."
                 * 
                 * Here, we set the parent of the current node, to whatever it's parent-parent is.
                 * In other words, we set the parent to be the "grand-parent", if any.
                 * Then, we update the pointer to this value and repeat the process
                 * until the 
                 * before we go to the parent, set the parent of cursor to its grand parent
                 * assuming we have a "linkedlist" we're going up the chain, making it shorter
                */ 
                parents[cursor] = parents[parents[cursor]]
                cursor = parents[cursor];
            }

            return cursor;
        }

        // STEP: 3
        const union = (n1, n2) => {
            let p1 = findHighestRankingNodeInPath(n1), p2 = findHighestRankingNodeInPath(n2);
            if (p1 === p2) {
                // no union performed, these nodes are already connected as they have the same parent
                return 0;
            }

            if (rank[p1] > rank[p2]) {
                parents[p1] = p2; // p2's daddy is p1
                rank[p2] += rank[p1] // p2 increments rank by rank of p1
            } else {
                parents[p2] = p1;
                rank[p1] += rank[p2];
            }
            return 1;
        }


        // ASSUMPTION 2:
        let solution = n;
        for (let [n1, n2] of edges) {
            solution -= union(n1, n2);
        }
        return solution;
    }