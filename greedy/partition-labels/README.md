[Leetcode](https://leetcode.com/problems/partition-labels/description/)
[Neetcode](https://neetcode.io/problems/partition-labels)

```javascript
/**
 * @param {string} s
 * @return {number[]}
 */
var partitionLabels = function (s) {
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

    // this is the pattern for the greedy algo
    if (i === end) {
      res.push(size);
      size = 0;
    }
  }
  return res;
};
```
