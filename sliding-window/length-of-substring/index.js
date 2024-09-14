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

const withTwoPointers = (str) => {
  let solution = 0;
  const s = str.split('');
  for (let l = 0; l <= s.length - 1; l++) {
    let r = l;
    const window = new Set();
    while (r < s.length && !window.has(s[r])) {
      window.add(s[r]);
      r += 1;
    }
    solution = Math.max(solution, window.size);
  }
  return solution;
};

export const lengthOfLongestSubstring = withSet;
