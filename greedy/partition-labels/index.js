/**
 * @param {string} s
 * @return {number[]}
 */
export const mine = function (s) {
  // Given a string S
  // When splitting S as into an array of parts P
  // And P is as long as possible
  // And each element of P contains distinct characters
  // And joining each element together reforms S
  // Then return the length of each element of P

  /**
        Steps
            1. get the max i for each character (map, an array, whatever)
            2. for each char in s
                a. get maxI for char
                b. get maxI between [i:maxI]
    */

  // Step 1: max i for each character
  const max = {};
  let i = 0;
  for (const char of s) {
    max[char] = i;
    i++;
  }

  const solution = [];
  i = 0;

  const getFinalIndex = (start, end) => {
    let l = start,
      r = end;
    while (l <= r) {
      r = Math.max(r, max[s[l]]);
      l++;
    }
    return r;
  };

  while (i < s.length) {
    const char = s[i];
    const endIndex = max[char];
    const finalIndex = getFinalIndex(i, endIndex);
    solution.push(finalIndex - i + 1);
    i = finalIndex + 1;
  }

  return solution;
};

export function solution(S) {
  let lastIndex = {};
  for (let i = 0; i < S.length; i++) {
    lastIndex[S[i]] = i;
  }

  let res = [];
  let size = 0,
    end = 0;
  for (let i = 0; i < S.length; i++) {
    size++;
    end = Math.max(end, lastIndex[S[i]]);

    if (i === end) {
      res.push(size);
      size = 0;
    }
  }
  return res;
}

export const partitionLabels = solution;
