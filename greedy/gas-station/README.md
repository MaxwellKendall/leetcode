[Leetcode](https://leetcode.com/problems/gas-station/description/)

```javascript
/**
 * @param {number[]} gas
 * @param {number[]} cost
 * @return {number}
 */
var canCompleteCircuit = function(gas, cost) {
    // inTank = 0
    // inTank += gas[i]
    // inTank -= cost[i + 1]
    // for each index, go through the entire array (n^2)
    // gas = [1, 2, 3, 4, 5]
    // cost= [3, 4, 5, 1, 1]
    const n = gas.length;

    for (let i = 0; i < n; i++) {
        let inTank = gas[i], stops = 1, prevStop = -1;
        while (inTank >= 0 && stops <= n) {
            const nextStop = i + stops >= n
                ? (i + stops) - n
                : i + stops;
            inTank -= prevStop < 0 ? 0 : cost[prevStop]
            inTank += gas[nextStop]
            stops++
            prevStop = nextStop;
        }
        if (stops >= n && inTank >= 0) {
            return i;
        }
    }
    return -1;
};
```
