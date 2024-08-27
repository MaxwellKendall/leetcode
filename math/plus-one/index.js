import { measurePerformance } from '../../utils';

/**
 * @param {number[]} digits
 * @return {number[]}
 */
const usingForLoop = function (digits) {
  /**
        NOTES:
            1. incrementing by one will possibly change every other digit
        
        EXAMPLES
            1.   [9, 9, 9, 9, 9, 9] -> 
              [1, 0, 0, 0, 0, 0, 0]
            2.   [4, 9, 9, 9, 9, 9] -> 
                 [5, 0, 0, 0, 0, 0]

        STEPS:
            1. work backwards
            2. if # != 9, increment and return
            3a. if # === 9, 
            3b. increment to 0
            3c. go to next (from right -> left)
            3d. if next = 9, repeat 3a - 3c otherwise increment and return
            3e. if at i=0, prepend 1 and return
    */
  let shouldIncrement = true;
  for (let i = digits.length - 1; i >= 0; i--) {
    if (!shouldIncrement) break;
    if (digits[i] === 9) {
      digits[i] = 0;
    } else {
      digits[i] += 1;
      shouldIncrement = false;
    }
  }
  if (shouldIncrement) digits.unshift(1);
  return digits;
};

export const usingWhileLoop = (digits) => {
    let shouldIncrement = true, i = digits.length -1;
    while (shouldIncrement) {
        if (i < 0) {
            digits.unshift(1);
            shouldIncrement = false;
        } else if (digits[i] === 9) {
            digits[i] = 0;
        } else {
            digits[i] += 1;
            shouldIncrement = false;
        }
        i -= 1;
    }
    return digits;
}

export const plusOne = measurePerformance(usingWhileLoop);
