/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
const usingWhile = function (s1, s2) {
  /**
        NOTES:
            1. Assumes you know what is meant by "permutation"; 
               where s2 contains
                i. a contiguous substring where
                ii. all characters of s1 are present
                iii. with the same frequency

        Steps:
            1. create a hash map representing s1: { [char]: frequency }
            2. look at each letter in s2
            3. if letter is in map
                a. decrement count for letter
                b. go to next letter, check and decrement until
                c. all counts in map are zero OR
                d. letter is not in map
    */
  const getMap = () =>
    s1.split('').reduce((obj, char) => {
      return { ...obj, [char]: obj[char] + 1 || 1 };
    }, {});

  for (let l = 0; l < s2.length; l++) {
    const map = getMap();
    let r = l;
    if (map[s2[l]]) {
      while (map[s2[r]]) {
        map[s2[r]]--;
        r += 1;
      }
    }
    if (Object.values(map).every((v) => v === 0)) {
      return true;
    }
    r = 0;
  }
  return false;
};

// This works but is not up to par in performance.
const usingFor = (s1, s2) => {
  const getMap = (s) =>
    s.reduce((obj, char) => {
      return { ...obj, [char]: obj[char] + 1 || 1 };
    }, {});

  const map = getMap(s1.split(''));

  for (let l = 0; l <= s2.length - s1.length; l++) {
    let r = l + s1.length;
    const window = s2.split('').slice(l, r);
    const comparisonMap = getMap(window);
    const isSame = Object.keys(comparisonMap).every((k) => {
      return map[k] === comparisonMap[k];
    });
    if (isSame) return true;
  }
  return false;
}

export const isPermutation = usingFor;