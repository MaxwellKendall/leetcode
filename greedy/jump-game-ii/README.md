[Neetcode](https://neetcode.io/problems/jump-game-ii)

@todo greedy implement the greedy solution

Recursive:

```javascript
var jump = function (nums) {
  // minimum # of steps to get to the end of the array
  const recurse = (i) => {
    if (i >= nums.length - 1) return 0;
    const greatestIndex = i + nums[i];

    let solution = Infinity;
    for (let j = i + 1; j <= greatestIndex; j++) {
      solution = Math.min(solution, 1 + recurse(j));
    }

    return solution;
  };

  return recurse(0);
};
```

Memoized:

```javascript
var jump = function (nums) {
  // minimum # of steps to get to the end of the array
  const cache = {}; // { [i]: minSteps }
  const recurse = (i) => {
    if (i in cache) return cache[i];
    if (i >= nums.length - 1) return 0;
    const greatestIndex = i + nums[i];

    let solution = Infinity;
    for (let j = i + 1; j <= greatestIndex; j++) {
      solution = Math.min(solution, 1 + recurse(j));
    }
    cache[i] = solution;
    return cache[i];
  };

  return recurse(0);
};
```

DP:

```javascript
var jump = function (nums) {
  // minimum # of steps to get to the end of the array
  const dp = Array.from({ length: nums.length }).fill(Infinity);
  dp[dp.length - 1] = 0;

  for (let i = nums.length - 2; i >= 0; i--) {
    const greatestIndex = i + nums[i];
    for (let j = i; j <= greatestIndex; j++) {
      if (j >= dp.length) {
        dp[i] = Math.min(dp[i], j - i);
      } else {
        dp[i] = Math.min(dp[i], 1 + dp[j]);
      }
    }
  }

  return dp[0];
};
```

Greedy:

```javascript

```
