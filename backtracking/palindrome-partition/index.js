/**
    @param substr: []string
*/
const isPalindrome = (substr) => {
  let l = 0,
    r = substr.length - 1;
  while (l <= r) {
    if (substr[l] === substr[r]) {
      l += 1;
      r -= 1;
    } else {
      return false;
    }
  }
  return true;
};

/**
 * @param {string} s
 * @return {string[][]}
 */
const initial = function (s) {
  /**
        palindrome: same forwards as backwards

            1 - every individual letter is a palindrome
            2 - the input itself is possibly a palindrome

        b b b a a a

        for each letter
            find some substring that is a palindrome
                - find every possible subset where this palindrome is present
        [b] yes
            [b] [b b a a a] no
            [b] [b] [b a a a] no
            [b] [b] [b] [a a a] yes
            [b] [b] [b] [a] [a a] yes
            [b] [b] [b] [a] [a] [a] yes!
        [b b] yes
            [b  b] [b a a a] no
            [b  b] [b] [a a a] yes
            [b  b] [b] [a] [a a] yes
            [b  b] [b] [a] [a] [a] yes
    */

  const solution = [];

  /**
        @param palindrome: string
        @param candidates: [][]string
    */
  const findAllPartitionsWithPalindrome = (palindrome, candidates) => {
    if (candidates.every(isPalindrome)) {
      solution.push([...palindrome, ...candidates]);
    }
    const lastSubstr = candidates[candidates.length - 1];
    const partition = lastSubstr.shift();
    if (lastSubstr.length === 0) return;
    const newCandidates = [...candidates, [partition], last];

    findAllParititionsWithPalindrome(palindrome, newCandidates);
  };

  const input = s.split('');
  for (let i = 0; i < input.length; i++) {
    const substr = s.slice(0, i + 1);
    if (isPalindrome(substr)) {
      findAllPartitionsWithPalindrome(substr);
    }
  }

  return solution;
};

const recursiveSolution = (str) => {
  const solution = [];
  const partition = [];
  const buildPartition = (i) => {
    if (i >= str.length) {
      solution.push([...partition]);
      return;
    }
    for (let j = i; j < str.length; j++) {
      const substr = str.substr(i, j + 1);
      if (isPalindrome(substr)) {
        partition.push(substr);
        buildPartition(j + 1);
        partition.pop();
      }
    }
  };
  buildPartition(0, []);
  return solution;
};

export const palindromePartition = recursiveSolution;
