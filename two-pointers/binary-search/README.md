# [Prompt](https://leetcode.com/problems/binary-search/description/)
This is classic! Should be super easy.

ASSUMPTION: input is sorted order. In my explanation below I assume it is sorted in ASC order.

Basically we look at the middle of the array and compare the middle to the target; if gt we ignore the left half; if lt we ignore the right half.

A great example in the implementation shows to use `while(l <= r)` instead of `while(l < r)` as you can see in the third test example:

```javascript
    binarySearch([5], 5);
```

If we used `while(l < r)` the while loop would never execute.