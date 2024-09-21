/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
export const hashMap = function (nums, k) {
  /**
        NOTES:
            1. top 3 elements could be returned in reverse order ([3rd most, 2nd most, 1st most])
            2. input is unsorted
            3. we have to exhaust the input
            4. How can we build something in memory that isnt as big as the input?
                a. in other words, O(n) runtime and O(n) > memory
        
        Steps:
            1. exhaust the array, building a map
            2. iterate over the map
    */
  const map = {};
  nums.forEach((num) => {
    if (num in map) map[num]++;
    else map[num] = 1;
  });

  return Object.entries(map)
    .sort((a, b) => {
      const frequencyOfA = a[1];
      const frequencyOfB = b[1];
      return frequencyOfB - frequencyOfA;
    })
    .map((arr) => Number(arr[0]))
    .slice(0, k);
};

const optimizedArray = (nums, k) => {
  const count = {};
  /**
   * This is the trick right here:
   * frequency is an array where the index represents the number of times a given element appaers
   * at maximum, this array would be the length of nums
   */
  const frequency = Array.from({ length: nums.length + 1 }, () => []);
  nums.forEach((num) => {
    if (num in count) count[num]++;
    else count[num] = 1;
  });

  // populate the frequency array
  for (const num in count) {
    const freq = count[num];
    frequency[freq].push(parseInt(num));
  }

  const solution = [];

  for (let i = frequency.length - 1; i > 0; i--) {
    for (const num of frequency[i]) {
      if (solution.length === k) return solution;
      solution.push(Number(num));
    }
  }
  return solution;
};

export const topKFrequent = optimizedArray;
