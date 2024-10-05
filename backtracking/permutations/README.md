# [Leetcode](https://leetcode.com/problems/permutations/description/)
# [Neetcode](https://neetcode.io/problems/permutations)

@TAKEAWAY: This is a great example of using recursion. It's hard to follow but a good example.

Final Solution:
```javascript
    /**
     * @param nums: number[]
     * @returns: string[][] 
    */ 
    permute(nums) {
        const solution = [];

        // base case
        if (nums.length === 1) {
            solution.push([nums[0]]);
            return solution;
        }

        for (let i = 0; i < nums.length; i++) {
            const n = nums[i];
            const otherNums = nums.concat();
            otherNums.splice(i, 1); // evenutally this will just be one item
            
            /**
             * NOTE:
             * given n = 1; 
             * top of stack: the values will be [[2], [3]]
             * bottom will be: [[2, 3], [3, 2]]
            */
            // permutations: [][]string
            const permutations = recursive(otherNums);
            for (const permutation of permutations) {
                permutation.push(n);
                solution.push([...permutation]);
            }
        }

        return solution;
    }
```