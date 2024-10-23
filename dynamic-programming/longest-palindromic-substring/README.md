[Leetcode](https://leetcode.com/problems/longest-palindromic-substring/)
[Neetcode](https://neetcode.io/problems/longest-palindromic-substring)

Here we implement a different approach toward detecting palidromes. Instead of looking at the very end of
each string, we start at the middle and expand outward (starting at l = 0, r = 1 for even; l = 0, r = 0 for odd
palindromes)

@review implement this one again

```javascript
    longestPalindrome(s) {
        let res = '';
        let resLen = 0;

        for (let i = 0; i < s.length; i++) {
            // odd length
            let l = i;
                let r = i;
            while (l >= 0 && r < s.length && s.charAt(l) === s.charAt(r)) {
                if (r - l + 1 > resLen) {
                    res = s.substring(l, r + 1);
                    resLen = r - l + 1;
                }
                l--;
                r++;
            }

            // even length
            l = i;
            r = i + 1;
            while (l >= 0 && r < s.length && s.charAt(l) === s.charAt(r)) {
                if (r - l + 1 > resLen) {
                    res = s.substring(l, r + 1);
                    resLen = r - l + 1;
                }
                l--;
                r++;
            }
        }

        return res;
    }
```
