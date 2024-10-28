function solution(s, wordDict) {
  const dp = new Array(s.length + 1).fill(false);
  dp[s.length] = true; // we are at the end of the string, if we get to this index, we can return true

  for (let i = s.length - 1; i >= 0; i--) {
    for (const w of wordDict) {
      if (i + w.length <= s.length && s.slice(i, i + w.length) === w) {
        dp[i] = dp[i + w.length];
      }
      if (dp[i]) {
        break;
      }
    }
  }

  return dp[0];
}

export const wordBreak = solution;
