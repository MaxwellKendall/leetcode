[Leetcode](https://leetcode.com/problems/detect-squares/description/)
[Neetcode](https://neetcode.io/problems/count-squares)

NOTE: requires the knowledge and observance for the diagonal equation of a square

```javascript
class CountSquares {
  constructor() {
    this.countsByPoint = new Map();
    this.points = [];
  }

  /**
   * @param {number[]} point
   * @return {void}
   */
  add(point) {
    const p = point.join(',');
    this.countsByPoint.set(p, (this.countsByPoint.get(p) || 0) + 1);
    this.points.push(point);
  }

  /**
   * @param {number[]} point
   * @return {number}
   */
  count(point) {
    let solution = 0;
    const [px, py] = point;

    for (const [x, y] of this.points) {
      // duplicative points
      if (x === px || y === py) continue;

      // this implements the diagonal equation of a square
      const isDiagonalPoint = Math.abs(py - y) === Math.abs(px - x);
      if (!isDiagonalPoint) continue;

      solution +=
        (this.countsByPoint.get(`${x},${py}`) || 0) *
        (this.countsByPoint.get(`${px},${y}`) || 0);
    }

    return solution;
  }
}
```
