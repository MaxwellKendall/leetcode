[Leetcode](https://leetcode.com/problems/powx-n/)
[Neetcode](https://neetcode.io/problems/pow-x-n)

Brute Force:

```javascript
/**
 * @param {number} x
 * @param {number} n
 * @return {number}
 */
var myPow = function (x, n) {
  const compute = (base, exponent) => {
    if (exponent === 0) return 1; // x^0 = 1
    if (base === 1) return 1; // 1^n = 0
    if (exponent === 1) return base; // x^1 = x
    if (0 > exponent) {
      return (1 / base) * compute(x, exponent + 1);
    }
    return base * compute(base, exponent - 1);
  };

  return compute(x, n);
};
```

Divide + Conquer:

```javascript
var myPow = function (x, n) {
  const compute = (base, exponent) => {
    if (exponent === 0) return 1; // x^0 = 1
    if (base === 1) return 1; // 1^n = 0
    if (exponent === 1) return base; // x^1 = x
    const half = Math.floor(exponent / 2);
    const result = compute(base, half);
    const isExponentEven = exponent % 2 === 0;
    if (isExponentEven) return result * result;
    return base * result * result;
  };
  return n >= 0 ? compute(x, n) : 1 / compute(x, Math.abs(n));
};
```
