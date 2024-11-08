[Leetcode](https://leetcode.com/problems/valid-parenthesis-string/description/)
[Neetcode](https://neetcode.io/problems/valid-parenthesis-string)

@todo implement solution

This can be solved as a recursive dp problem. The greedy approach is tough.

```javascript
/**
 * @param {string} s
 * @return {boolean}
 */
function checkValidString(s) {
  let leftMin = 0;
  let leftMax = 0;

  for (const c of s) {
    if (c === '(') {
      leftMin++;
      leftMax++;
    } else if (c === ')') {
      leftMin--;
      leftMax--;
    } else {
      leftMin--;
      leftMax++;
    }
    if (leftMax < 0) {
      return false;
    }
    if (leftMin < 0) {
      leftMin = 0;
    }
  }
  return leftMin === 0;
}
```
