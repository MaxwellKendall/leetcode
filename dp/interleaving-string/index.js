/**
 * @param {string} s1
 * @param {string} s2
 * @param {string} s3
 * @return {boolean}
 */
const recursive = function (s1, s2, s3) {
  const dfs = (p, p1, p2) => {
    // iff each pointer exceeds it's bounds can we safely conclude all strings have been interleaved
    if (p >= s3.length) return s1.length === p1 && s2.length === p2;

    if (p1 < s1.length && s3.charAt(p) === s1.charAt(p1)) {
      // if this returns false, that does not mean we can safely conclude there is no possible way
      if (dfs(p + 1, p1 + 1, p2)) return true;
    }
    if (p2 < s2.length && s3.charAt(p) === s2.charAt(p2)) {
      if (dfs(p + 1, p1, p2 + 1)) {
        return true;
      }
    }
    // if neither of the above returns were met, we can safely return false
    return false;
  };

  return dfs(0, 0, 0);
};

const memoized = function (s1, s2, s3) {
  const cache = {}; // {1/2-}
  const dfs = (p, p1, p2) => {
    // iff each pointer exceeds it's bounds can we safely conclude all strings have been interleaved
    if (p >= s3.length) return s1.length === p1 && s2.length === p2;
    const p1Key = `1-${p1}-${p}`;
    const p2Key = `2-${p2}-${p}`;

    // if this returns false, we cannot safely conclude there is no possible way
    if (p1 < s1.length && s3.charAt(p) === s1.charAt(p1)) {
      if (`${p1Key}` in cache) return cache[p1Key];
      if (dfs(p + 1, p1 + 1, p2)) {
        cache[p1Key] = true;
        return true;
      }
    }
    if (p2 < s2.length && s3.charAt(p) === s2.charAt(p2)) {
      if (`${p2Key}` in cache) return cache[p2Key];
      if (dfs(p + 1, p1, p2 + 1)) {
        cache[p2Key] = true;
        return true;
      }
    }

    // if neither of the above were true, we can safely return false
    cache[p1Key] = false;
    cache[p2Key] = false;
    return false;
  };

  return dfs(0, 0, 0);
};

const optimized = function (s1, s2, s3) {
  let m = s1.length,
    n = s2.length;
  if (m + n !== s3.length) return false;

  // swap m and n
  if (m < n) {
    [s1, s2] = [s2, s1];
    [m, n] = [n, m];
  }

  let dp = Array(n + 1).fill(false);
  dp[n] = true;
  for (let i = m; i >= 0; i--) {
    let nextDp = true;
    for (let j = n - 1; j >= 0; j--) {
      let res = false;
      if (i < m && s1[i] === s3[i + j] && dp[j]) {
        res = true;
      }
      if (j < n && s2[j] === s3[i + j] && nextDp) {
        res = true;
      }
      dp[j] = res;
      nextDp = dp[j];
    }
  }
  return dp[0];
};

export const isInterleave = memoized;
