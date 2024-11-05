[Leetcode](https://leetcode.com/problems/jump-game/description/)
[Neetcode](https://neetcode.io/problems/jump-game)

@todo implement greedy solution

Approach: recursion -> memo -> dp
- reverse question: from end index, can you reach the first index?
- nums[i] = maximum indecies to increment
    - Each nums[i] = maximum of nums[i] (n) decisions

Recursive:
```javascript
var canJump = function(nums) {
    /**
        - reverse question: from end index, can you reach the first index?

        - nums[i] = maximum indecies to increment
            - Each nums[i] = maximum of nums[i] (n) decisions

        recursion -> memo -> dp
    */
    
    // returns true/false
    const jump = (i) => {
        if (i >= nums.length) return false;
        if (i === nums.length - 1) return true;
        
        const remainingSteps = (nums.length - 1) - i;
        const maxStepsFromHere = nums[i];
        
        for (let n = i + 1; n <= i + maxStepsFromHere; n++) {
            if (jump(n)) return true;
        }

        return false;
    }

    return jump(0);
};
```

With memo:
```javascript
var canJump = function(nums) {   
    // [i]: boolean
    const memo = {};    
  
    // @returns true/false
    const jump = (i) => {
        if (i in memo) return memo[i];
        if (i >= nums.length) return false;
        if (i === nums.length - 1) return true;
        
        const remainingSteps = (nums.length - 1) - i;
        const maxStepsFromHere = nums[i];
        
        let result = false;
        for (let n = i + 1; n <= i + maxStepsFromHere; n++) {
            if (result) break;
            result = jump(n);
        }

        memo[i] = result;
        
        return memo[i];
    }

    return jump(0);
};
```

With DP:
```javascript
var canJump = function(nums) {
    
    // number[]: dp[i] = number can we reach the end index from here
    const dp = Array.from({ length: nums.length }).fill(false);
    dp[dp.length - 1] = true;
    for (let i = nums.length - 2; i >= 0; i--) {
        const maxStepsFromHere = nums[i];
        dp[i] = dp.slice(i + 1, i + maxStepsFromHere + 1).some(v => v === true);
    }

    return dp[0];
};
```

With greedy:
```javascript
function greedy(nums) {
  let goal = nums.length - 1;

  for (let i = nums.length - 2; i >= 0; i--) {
    if (i + nums[i] >= goal) {
      goal = i;
    }
  }

  return goal === 0;
}

```