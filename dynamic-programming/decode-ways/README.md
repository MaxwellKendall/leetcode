[Neetcode](https://neetcode.io/problems/decode-ways)

@review solution

I honestly don't get this at all. Use [this solution](https://www.youtube.com/watch?v=Y4bGiguOYfU&ab_channel=CodewithCarter). The one from neetcode
is not great.

```javascript
export const decode = (s) => {
  const cache = {};
  // this is just our base case
  cache[s.length] = 1;

  const countMutationsAtIndex = (i) => {
    if (cache[i]) return cache[i];
    if (s.charAt(i) === '0') return 0;

    let solution = 0;
    if (
      i + 1 < s.length &&
      (s.charAt(i) === '1' || (s.charAt(i) === '2' && s.charAt(i + 1) <= '6'))
    ) {
      solution = countMutationsAtIndex(i + 1) + countMutationsAtIndex(i + 2);
    } else {
      solution = countMutationsAtIndex(i + 1);
    }
    cache[i] = solution;
    return solution;
  };
  return countMutationsAtIndex(0);
};
```
