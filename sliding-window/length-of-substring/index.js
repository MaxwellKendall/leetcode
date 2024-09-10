const withSet = function (s) {
  /**
        NOTES: 
            1. No repeating characters requires a unique detection mechanism
            2. alpha
        STEPS:
            1. create a set
            2. check if the set has the value
            3. if it does, clear the set and register the longest substr as of yet
    */
  let solution = 0;
  const uniqueValues = new Set();
  for (let i = 0; i < s.length; i++) {
    if (uniqueValues.has(s[i])) {
      uniqueValues.clear();
    }
    uniqueValues.add(s[i]);
    solution = Math.max(uniqueValues.size, solution);
  }
  return solution;
};

const withTwoPointers = (s) => {
  const charSet = new Set();
  let l = 0;
  let solution = 0;

  for (let r = 0; r < s.length; r++) {
    while (charSet.has(s[r])) {
      charSet.delete(s[l]);
      l++; // shrinking the size of the window
    }
    const currentWindowSize = r - l + 1;
    charSet.add(s[r]);
    solution = Math.max(solution, currentWindowSize);
  }
  return solution;
};

export const lengthOfLongestSubstring = withTwoPointers;
