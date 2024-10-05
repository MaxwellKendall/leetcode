/**
 * @param {number[]} nums
 * @return {number[][]}
 */
export const initialAttempt = function (nums) {
  /**
        This is the same problem as subsets but it includes the various orders that a given subset can have
        [1,2,3], [2,1,3], [2,3,1], [3,2,1], [3,1,2], [1, 3, 2]
                            
                            [1, 2, 3]
                            [_, _, _] (n * n - 1) (3*2 = 6)

        Notes:
            - swapping two indecies
            - against a mutated arry
            - perhaps we can keep track of the original to make sure we aren't going back to it

        Steps:
            1- going from left to right
            2- swap i with i + 1 in a copy of nums c_nums
            3- add c_nums to the solution
            4- swap relative to the latest mutated array
    */
  const solution = [nums];

  for (let i = 0; i < nums.length; i++) {
    const arr = [...solution[solution.length - 1]];
    const v1 = arr[i];
    let r = i + 1;
    while (r < nums.length) {
      const v2 = arr[r];
      arr[r] = v1;
      arr[i] = v2;
      r += 1;
      solution.push(arr);
    }
  }

  return solution;
};

const recursive = (nums) => {
  const solution = [];

  // base case
  if (nums.length === 1) {
    solution.push([nums[0]]);
    return solution;
  }

  for (let i = 0; i < nums.length; i++) {
    const n = nums[i];
    const otherNums = nums.concat();
    otherNums.splice(i, 1); // evenutally this will just be one item

    /**
     * NOTE:
     * given n = 1;
     * top of stack: the values will be [[2], [3]]
     * bottom will be: [[2, 3], [3, 2]]
     */

    // permutations: [][]string
    const permutations = recursive(otherNums);
    for (const permutation of permutations) {
      permutation.push(n);
      solution.push([...permutation]);
    }
  }

  return solution;
};

export const permute = recursive;
