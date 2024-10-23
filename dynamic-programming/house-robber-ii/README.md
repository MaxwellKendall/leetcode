[Leetcode](https://leetcode.com/problems/house-robber-ii/description/)
[Neetcode](https://neetcode.io/problems/house-robber-ii)

@review dynamic-programming

Over-complicated this with using mutable index-based variables. The solution was much easier
by just updating the input at the callsite.


```javascript
/**
 * @param {number[]} nums
 * @return {number}
 */
export const houseRobberII = function (nums) {
  /**
        Approach
            - determine which element in the array to take
                - maintain the following variables:
                    - last
                    - previous
                    - current
                    - next
                - using this logic: Math.max(current + last, previous)
            - we should instantiate previous and last to represent the houses being in a circle as follows
                - last: nums[i-2]
                - previous: nums[i-1]
                - current: nums[i+0]
                - next: nums[i+1]
            - we should end the loop early to reflect this instantiation
                - for (i=0; i <= nums.length - 3; i++)
        
        Example A: [1,2,3]
            - last: 2
            - previous: 3
            - current: 1
            loop: 1 iteration
                Math.max(1 + 2, 3)
            solution -> 3
        
        Example B: [2, 3, 2]
            - last: 3
            - previous: 2
            - current: 2
            loop: 1 iteration
                Math.max(2 + 3, 3)
            solution -> 5 (wrong)

        NOTE: Example B
            - This is wrong because the "last" variable is not valid.
            How can we validate this variable is not also the "next" variable?
                - if (next === last)
    */

  const take = (arr) => {
    let last = 0,
      prev = 0;
    for (let n of arr) {
      const v = Math.max(last + n, prev);
      last = prev;
      prev = v;
    }
    return prev;
  };

  return Math.max(nums[0], take(nums.slice(1)), take(nums.slice(0, -1)));
};

```