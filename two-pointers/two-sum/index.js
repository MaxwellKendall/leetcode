/**
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
const subOptimal = function (numbers, target) {
  /**
        NOTES:
            1. array is sorted in ascending order
            2. return value is an array representing the 1-based indecies of those which add up to the target
            3. there is only one solution
            4. cannoy use the same element twice
            5. extra space allowed is O(1)

        OBSERVATIONS:
            1. we can ignore all numbers greater than the target
        
        Steps:
            1. once we are looking at the sub-array where all values are less than the target
            2. start anywhere (left, right middle?)
            3. subtract the current element from the target, search for this value using binary search
            4. we can be certain this value is in the array for at least one element
        
        Complexity:
            Binary search is O(log n)
            We will perform binary search, in the worst case, for every element in the array
            -> O(n) * O(log n) = O(n log n)
    */

  const binarySearch = (value, endIndex, excludedIndex) => {
    let l = 0,
      r = endIndex;
    while (l <= r) {
      let mid = Math.floor(r + l / 2);
      if (numbers[mid] === value) return mid;
      if (numbers[mid] > value) {
        r = mid - 1;
      } else {
        l = mid + 1;
      }
    }
    return -1;
  };

  let right = numbers.length - 1;

  for (let i = 0; i <= right; i++) {
    const needed = target - numbers[i];
    const otherIndex = binarySearch(needed, right, i);
    if (otherIndex > -1) {
      return [i + 1, otherIndex + 1];
    }
  }
  return [-1, -1];
};

const optimal = function (numbers, target) {
  /**
    NOTES:
        1. array is sorted in ascending order
        2. return value is an array representing the 1-based indecies of those which add up to the target
        3. there is only one solution
        4. cannoy use the same element twice
        5. extra space allowed is O(1)
    
    Steps:
        1. We can perform a binary search operation here because its a sorted array
        2. We look at the begining and end of the array, and sum the two values
        3. If less than the target, increment from the left
        4. If greater than the target, decrement from the right
    
    Complexity:
*/

  let l = 0,
    r = numbers.length - 1;

  while (l <= r) {
    const currentSum = numbers[l] + numbers[r];
    if (currentSum === target) return [l + 1, r + 1];
    if (currentSum > target) {
      r -= 1;
    } else {
      l += 1;
    }
  }
};

export const twoSum = optimal;
