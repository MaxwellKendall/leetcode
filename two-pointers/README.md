# Two Pointers Strategy
Two pointers is a strategy of iterating through an array by incrementing or decrementing two variables which are used to look up elements in the array by their index. 

For example:
```javascript
var input = [1, 2, 3, 4];
var [l, r] = [0, input.length - 1];
while (l < r) {
    l += 1;
    r -= 1;
}
 ```

Generally speaking you would typically expect:
1. A sorted array
2. Increment `l` or decrement `r` on logically distinct conditions