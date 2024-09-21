# [Prompt](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/)

Original Notes:
```javascript
  /**
        This one is pretty easy. While the left pointer is > right pointer, we are rotated.

        Once the l < r, we have the true beginning of the sorted array
     */
```

The problem with the above is that it doesnt run in O(log n).