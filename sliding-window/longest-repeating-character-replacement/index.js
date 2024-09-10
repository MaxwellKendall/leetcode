/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
export const characterReplacement = function (s, k) {
  /**
        NOTES:
            1. k = # of swapws
            2. only upper case letters

    Steps:
        1. Identifiy the most frequent character in a window
        2. Get the "needed swaps" for the window to be valid
            a. That is, the length of the window, minus the count of most frequent character 
        3. While "needed swaps" exceeds the allowed swaps
            a. shift the left pointer
            b. decrement the value of the left pointer in the count map
    */
  let l = 0;
  let max = 0;
  let solution = 0;
  const map = {};
  for (let r = 0; r < s.length; r++) {
    map[s[r]] ? (map[s[r]] = map[s[r]] + 1) : (map[s[r]] = 1);
    max = Math.max(max, map[s[r]]);

    while (r - l + 1 - max > k) {
      map[s[l]] = map[s[l]] - 1;
      l += 1;
    }
    solution = Math.max(solution, r - l + 1);
  }
  return solution;
};
