export const longestPalindrome = (s) => {
  /**
    Approach: Use "from the center" method of checking for substrings
        1. check for odd substrings
            ie: b a b a d
              - from the same index: l--, r++
        2. check for even substrings
            ie: c b b d
            - from i + i+1
                - l-- r++
        3. Do two loops, one for odd, one for even
  */
  let res = '';
  let resLen = 0;

  for (let i = 0; i < s.length; i++) {
    // odd length
    let l = i;
    let r = i;
    while (l >= 0 && r < s.length && s.charAt(l) === s.charAt(r)) {
      const currentLength = r - l + 1;
      if (currentLength > resLen) {
        res = s.substring(l, r + 1);
        resLen = currentLength;
      }
      l--;
      r++;
    }

    // even length
    l = i;
    r = i + 1;
    while (l >= 0 && r < s.length && s.charAt(l) === s.charAt(r)) {
      const currentLength = r - l + 1;
      if (currentLength > resLen) {
        res = s.substring(l, r + 1);
        resLen = currentLength;
      }
      l--;
      r++;
    }
  }

  return res;
};
