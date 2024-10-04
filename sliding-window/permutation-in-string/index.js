function getDiffScore(s2, s1) {
  let totalChars = Array.from(s1.values()).reduce((acc, curr) => acc + curr, 0);
  for (let entry of s2.entries()) {
    const [char, reps] = entry;
    if (!s1.has(char)) {
      return -1;
    } else {
      if (reps <= s1.get(char)) {
        totalChars = totalChars - reps;
      } else {
        return -1;
      }
    }
  }
  return totalChars;
}

/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
function checkInclusion(s1, s2) {
  const s1Map = s1.split('').reduce((acc, curr) => {
    if (!acc.has(curr)) acc.set(curr, 1);
    else acc.set(curr, acc.get(curr) + 1);
    return acc;
  }, new Map());

  let l = 0;
  let r = 0;

  const chars = s2.split('');
  const store = new Map();

  while (r < chars.length) {
    if (!store.has(chars[r])) store.set(chars[r], 1);
    else store.set(chars[r], store.get(chars[r]) + 1);

    const diffScore = this.getDiffScore(store, s1Map);

    if (diffScore === -1) {
      if (store.get(chars[l]) === 1) store.delete(chars[l]);
      else store.set(chars[l], store.get(chars[l]) - 1);
      l++;
      r++;
    }

    if (diffScore > 0) r++;
    if (diffScore === 0) return true;
  }
  return false;
}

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
};

const mostIntuitive = (s1, s2) => {
  const getHash = (str) => {
    const arr = Array.from({ length: 26 }, () => 0);
    str.split('').forEach((char) => {
      const i = char.charCodeAt() - 'a'.charCodeAt();
      arr[i]++;
    });
    return arr;
  };

  const isHashMatch = (arr1, arr2) => {
    return arr1.every((_v, i) => {
      return arr2[i] === arr1[i];
    });
  };

  const s1Hash = getHash(s1);
  const windowSize = s1.length;
  let l = 0;
  while (l <= s2.length - windowSize) {
    if (s1.includes(s2[l])) {
      const permutation = s2.substr(l, windowSize);
      const hash = getHash(permutation);
      if (isHashMatch(s1Hash, hash)) return true;
    }
    l += 1;
  }
  return false;
};

export const isPermutation = mostIntuitive;
