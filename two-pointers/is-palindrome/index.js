const isAlphaNumericValue = (v) => {
  const charCode = v.toLowerCase().charCodeAt();
  const isAlpha = charCode >= 'a'.charCodeAt() && charCode <= 'z'.charCodeAt();
  if (isAlpha) return true;
  const isNumeric =
    charCode >= '0'.charCodeAt() && charCode <= '9'.charCodeAt();
  return isNumeric;
};

export const isPalindrome = function (s) {
  let l = 0;
  let r = s.length - 1;
  while (l < r) {
    while (l < r && !isAlphaNumericValue(s[l])) {
      l += 1;
    }
    while (r > l && !isAlphaNumericValue(s[r])) {
      r -= 1;
    }
    if (s[r].toLowerCase() !== s[l].toLowerCase()) return false;
    l += 1;
    r -= 1;
  }
  return true;
};
