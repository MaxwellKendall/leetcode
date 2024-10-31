[Leetcode](https://leetcode.com/problems/longest-common-subsequence/)
[Neetcode](https://neetcode.io/problems/longest-common-subsequence)

Given two strings text1 and text2, return the length of their longest common subsequence. If there is no common subsequence, return 0.

![example](./grid.png)

👆 Starting with the bottom right of the grid.
Steps:
    1. Create a 2d grid where each cell represents the length of the greatest common subsequence between the two strings
    2. Start at the bottom right of the grid, and working our way backward
    3. If there is a match, move diagonally
    4. If there is not a match, move horizontally and vertically (returning the maximum value between the two)

```javascript
function longestCommonSubsequence(text1, text2) {
  const dp = Array(text1.length + 1)
    .fill()
    .map(() => Array(text2.length + 1).fill(0));

  for (let i = text1.length - 1; i >= 0; i--) {
    for (let j = text2.length - 1; j >= 0; j--) {
      if (text1[i] === text2[j]) {
        const remainingSubstr = dp[i + 1][j + 1]; // the value at the diagnoally bottom-right position
        dp[i][j] = 1 + remainingSubstr;
      } else {
        const substrExcludingChar1 = dp[i + 1][j] // next row, same column
        const substrExcludingChar2 = dp[i][j + 1] // next column, same row
        dp[i][j] = Math.max(substrExcludingChar1, substrExcludingChar2);
      }
    }
  }

  return dp[0][0];
}
```

[Algorithm: Longest Common Subsequence](https://neetcode.io/courses/advanced-algorithms/20)

#dp
#2d-dp
#lcs
#longest-common-subsequence
