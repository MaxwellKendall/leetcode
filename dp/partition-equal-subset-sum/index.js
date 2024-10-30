/**
 * @param {number[]} nums
 * @return {boolean}
 */
export const attempt = function (nums) {
  /**
        Split down the middle
        sum
        identify a target
        if that target doesnt exist?
    */

  const mid = Math.floor(nums.length / 2);

  let a = nums.slice(0, mid),
    b = nums.slice(mid);
  let aSum = a.reduce((acc, n) => acc + n, 0);
  let bSum = b.reduce((acc, n) => acc + n, 0);

  while (a.length && b.length && aSum !== bSum) {
    const diff = Math.abs(aSum - bSum);
    const greatest = aSum > bSum ? a : b;
    if (diff % 2 === 0) {
      const target = diff / 2;
      if (greatest.includes(target)) {
        return true;
      }
    }
    if (aSum > bSum) {
      // take from a
      const next = a.pop();
      aSum -= next;
      bSum += next;
      b.push(next);
    } else {
      const next = b.pop();
      bSum -= next;
      aSum += next;
      a.push(next);
    }
  }

  return aSum === bSum;
};

function solution(nums) {
  const sum = nums.reduce((acc, num) => acc + num, 0);
  if (sum % 2 !== 0) {
    return false;
  }

  const target = sum / 2;
  let dp = new Set();
  dp.add(0);

  // going backwards
  for (let i = nums.length - 1; i >= 0; i--) {
    const nextDP = new Set();
    for (const t of dp) {
      /**
       * NOTE:
       * if a single entry equals our target
       * then we return true, as we know as a matter of
       * mathematical certainty, the remaining array
       * (whatever it is) must sum to the other half
       */
      if (t + nums[i] === target) {
        return true;
      }
      nextDP.add(t + nums[i]);
      nextDP.add(t);
    }
    dp = nextDP;
  }
  return false;
}

export const canPartition = solution;
