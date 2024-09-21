/**
 * @param {string[]} strs
 * @return {string[][]}
 */
export const hashingFunctionOne = function (strs) {
  /**
        NOTES:
            1. return a 2d array
            2. this requires creating a hashing function with the following requirements:
                a. each hash represents a unique value
                b. that value should be calculated by the letters + the frequency of those letters

        Steps
            1. iterate over each str
            2. for each str, produce a hash
            3. check against exisiting hashes
            4. if hashing exists, group together
            5. if not, create a new group
    */
  const hashFn = (str) => str.split('').sort().join();
  const map = {};
  for (const str of strs) {
    const key = hashFn(str);
    if (map[key]) {
      map[key].push(str);
    } else {
      map[key] = [str];
    }
  }
  return Object.values(map);
};

export const hashingFunctionTwo = function (strs) {
  /**
        NOTES:
            1. return a 2d array
            2. this requires creating a hashing function with the following requirements:
                a. each hash represents a unique value
                b. that value should be calculated by the letters + the frequency of those letters

        Steps
            1. iterate over each str
            2. for each str, produce a hash
            3. check against exisiting hashes
            4. if hashing exists, group together
            5. if not, create a new group
    */
  const hashFn = (str) => {
    return str
      .split('')
      .reduce((arr, char) => {
        const i = char.charCodeAt() - 'a'.charCodeAt();
        arr[i]++;
        return arr;
      }, new Array(26).fill(0));
  };
  const map = {};
  for (const str of strs) {
    const key = hashFn(str);
    if (map[key]) {
      map[key].push(str);
    } else {
      map[key] = [str];
    }
  }
  return Object.values(map);
};

export const groupAnagrams = hashingFunctionTwo;
