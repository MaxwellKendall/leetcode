[Leetcode](https://leetcode.com/problems/word-break/)
[Neetcode](https://neetcode.io/problems/word-break)

@review dp

Definitely can diagram this one!

```javascript
function wordBreak(s, wordDict) {
        const dp = new Array(s.length + 1).fill(false);
        dp[s.length] = true;

        for (let i = s.length - 1; i >= 0; i--) {
            for (const w of wordDict) {
                if (
                    i + w.length <= s.length &&
                    s.slice(i, i + w.length) === w
                ) {
                    dp[i] = dp[i + w.length];
                }
                if (dp[i]) {
                    break;
                }
            }
        }

        return dp[0];
    }
```

Attempt:

```javascript
/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {boolean}
 */
var wordBreak = function (s, wordDict) {
  /**
    a segment of a word may match multiple dictionary entries
     
    brute force: 
        for every dictionary word,
            - remove substr from s
    
    edge case:
        previously removed substr prevent us from removing all the substr
        
  */

  let str = s;
  let str2 = s;
  let take = true;
  for (const word of wordDict) {
    while (take && str.indexOf(word) > -1) {
      const startIndex = str.indexOf(word);
      const endIndex = startIndex + word.length;
      str = str.substr(0, startIndex) + str.substr(endIndex);
    }
    while (!take && str2.indexOf(word) > -1) {
      const startIndex = str2.indexOf(word);
      const endIndex = startIndex + word.length;
      str2 = str2.substr(0, startIndex) + str2.substr(endIndex);
    }

    take = !take;
  }

  return str.length === 0 || str2.length === 0;
};
```
