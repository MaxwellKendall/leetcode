[Leetcode](https://leetcode.com/problems/hand-of-straights/description/)
[Neetcode](https://neetcode.io/problems/hand-of-straights)

@todo implement solution

```javascript
/**
 * @param {number[]} hand
 * @param {number} groupSize
 * @return {boolean}
 */
var isNStraightHand = function(hand, groupSize) {
    // re-arrange
    /**
        first validation: hand.length % groupSize = 0
     */
    const isValid = hand % groupSize === 0;
    if (!isValid) return false;
    const map = hand.reduce((acc, curr) => {
        acc.set(count, (acc.get(count) || 0))
    }, new Map();)

    for (const n of hand) {
        // traverse map to confirm that this is possible
    }
    

    return true;
};
```