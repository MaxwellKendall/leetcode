/**
 * @param {number[]} nums
 * @return {number}
 */
const nonOptimal = function (nums) {
  /**
        NOTES:
            1. unsorted array
            2. identify the longest consecutive sequence of integers; ie, 1,2,3,4 -> 4

        Steps:
            1. Sort the array
            2. Look at the array with two pointers at a time, curr & next
            3. If next is curr + 1, increment counter
                3a. Otherwise, reset counter to 1
            4. increment two pointers
            5. return largest value of counter

    */
  if (nums.length === 0) return 0;
  const sorted = nums.sort((a, b) => a - b); // ascending

  let solution = 1;
  let currentSequence = 1;
  let current = 0,
    next = 1;
  while (next < nums.length) {
    if (nums[current] + 1 === nums[next]) {
      currentSequence++;
      solution = Math.max(solution, currentSequence);
    } else if (nums[current] !== nums[next]) {
      currentSequence = 1;
    }
    current++;
    next++;
  }

  return solution;
};

const subOptimalWithSet = (nums) => {
  if (nums.length === 0) return 0;
  const numsSet = new Set(nums);

  let solution = 1;
  for (let i = 0; i <= nums.length - 1; i++) {
    let currentSequence = 1;
    while (numsSet.has(nums[i] + currentSequence)) {
      currentSequence++;
      solution = Math.max(solution, currentSequence);
    }
  }
  return solution;
};

const optimalWithSet = (nums) => {
  const numsSet = new Set(nums);

  let solution = 0;
  for (const n of numsSet) {
    const isStartOfSequence = !numsSet.has(n - 1);
    if (isStartOfSequence) {
      // we are at the beginning of a sequence
      let currentSequence = 1;
      while (numsSet.has(n + currentSequence)) {
        currentSequence++;
      }
      solution = Math.max(solution, currentSequence);
    }
  }
  return solution;
};

export const longestConsecutive = optimalWithSet;
