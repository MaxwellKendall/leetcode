export const longestPalindrome = (s) => {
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
