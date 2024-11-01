[Leetcode](https://leetcode.com/problems/interleaving-string/description/)

@reivew dp

```javascript
var recursive = function (s1, s2, s3) {
  const dfs = (p, p1, p2) => {
    // if we increment the each index beyond the bounds, we've avoided an early return and can safely conclude all strings have been interleaved
    if (p >= s3.length) return s1.length === p1 && s2.length === p2;

    if (p1 < s1.length && s3.charAt(p) === s1.charAt(p1)) {
      // if this returns false, that does not mean we can safely conclude there is no possible way
      if (dfs(p + 1, p1 + 1, p2)) return true;
    }
    if (p2 < s2.length && s3.charAt(p) === s2.charAt(p2)) {
      if (dfs(p + 1, p1, p2 + 1)) {
        return true;
      }
    }
    // if neither of the above returns were met, we can safely return false
    return false;
  };

  return dfs(0, 0, 0);
};
```
#2d-dp
#dp