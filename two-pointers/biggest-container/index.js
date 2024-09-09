/**
 * @param {number[]} height
 * @return {number}
 */
export const maxArea = function (height) {
  /**
        NOTES:
            1. each line starts at the x axis (0, i)
            2. calculate area as h * w
            3. similar to the "Buy sell stock question"

        Steps:
            1. Optimize for the highest lines possible on both sides
            2. If one side has the higher line, keep it and move the other
    */

  let l = 0,
    r = height.length - 1;
  let solution = 0;

  while (l < r) {
    const w = r - l;
    const h = Math.min(height[l], height[r]);
    solution = Math.max(w * h, solution);
    if (height[l] <= height[r]) {
      l += 1;
    } else {
      r -= 1;
    }
  }

  return solution;
};
