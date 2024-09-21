/**
 * NOTE: this is not working!
 * @param {number[]} temperatures
 * @return {number[]}
 */
export const withoutAStack = (temps) => {
  /**
    NOTES:
        1. Return an array where rtrn[i]:
            a. is the number of days til a warmer temperature than temps[i]
            b. and rtrn[i] is 0 if no such day exists
    
    Steps:
        1. increment r pointer until temps[r] > temps[l]
        2. number of days in rtrn[l] is r - l
        3. if no such day exists, return 0
*/
  const solution = [];
  const indeciesByTemp = temps.reduce((obj, temp, i) => {
    if (obj[temp]) {
      return {
        ...obj,
        [temp]: [...obj[temp], i],
      };
    }
    return {
      ...obj,
      [temp]: [i],
    };
  }, {});

  const maxTemp = Math.max(...temps);

  for (let l = 0; l < temps.length; l++) {
    let incrementer = 1;
    while (
      temps[l] + incrementer <= maxTemp + 1 &&
      Math.max(...(indeciesByTemp[temps[l] + incrementer] ?? [])) <= l
    ) {
      incrementer += 1;
    }
    if (temps[l] + incrementer > maxTemp) {
      solution.push(0);
    } else {
      const indecies = indeciesByTemp[temps[l] + incrementer];
      const answer = indecies.filter((i) => i > l).sort((a, b) => a - b)[0];
      solution.push(answer - l);
    }
  }
  return solution;
};

const withAStack = (temperatures) => {
  const solution = new Array(temperatures.length).fill(0);
  const stack = []; // pair: [temp, index]

  for (let i = 0; i < temperatures.length; i++) {
    const t = temperatures[i];
    while (stack.length > 0 && t > stack[stack.length - 1][0]) {
      const [, stackInd] = stack.pop();
      solution[stackInd] = i - stackInd;
    }
    stack.push([t, i]);
  }
  return solution;
};

export const dailyTemperatures = withAStack;
