[Leetcode](https://leetcode.com/problems/merge-triplets-to-form-target-triplet/)
[Neetcode](https://neetcode.io/problems/merge-triplets-to-form-target)

I misunderstood the requirements. The following case highlights the requirements:

```javascript
// if we have a number larger than t[i] in any single element in the 2d array, return false
solution(
  [
    [2, 9, 3],
    [1, 8, 4], // 8 ruins it
    [1, 7, 5],
  ],
  [2, 7, 5]
);
// => false
/**
 * @param {number[][]} triplets
 * @param {number[]} target
 * @return {boolean}
 */
var mergeTriplets = function (triplets, target) {
  let x = false,
    y = false,
    z = false;
  for (const t of triplets) {
    x |= t[0] === target[0] && t[1] <= target[1] && t[2] <= target[2];
    y |= t[0] <= target[0] && t[1] === target[1] && t[2] <= target[2];
    z |= t[0] <= target[0] && t[1] <= target[1] && t[2] === target[2];
  }
  return x && y && z;
};
```
