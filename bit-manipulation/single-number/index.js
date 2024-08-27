/**
 * @param {number[]} nums
 * @return {number}
 */
const withBoundedMap = function (nums) {
  /**
        NOTES:
            1. (constant memory) excludes hash map - no it doesnt because the map is bounded by the set of digits
            2. (constant memory) perhaps we mutate the input?
            3. (linear run time) we have to look at every element in the array (for loop?)

        Steps
            1. iterate over array twice
            2. update a counter with the value of the current element 
            3. first time we add
            4. second time we subtrac
            5. if every value were there twice, the value of the counter would be zero
            6. it will be 0 + [element without second item]
    */

  const map = {};
  nums.forEach((v) => {
    if (map[v]) {
      map[v] += 1;
    } else {
      map[v] = 1;
    }
  });

  return Object.keys(map).find((k) => map[k] === 1);
};

const withXOrOperation = (nums) => {
    let counter = 0;
    nums.forEach(n => {
        counter ^= n;
    })
    return counter;
}

export const singleNumber = withXOrOperation;
