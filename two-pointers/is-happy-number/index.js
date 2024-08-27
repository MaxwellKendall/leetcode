import { measurePerformance } from '../../utils';

// Helper Functions
const calculateSquare = (num) => num * num;
const getDigits = (n) =>
  String(n)
    .split('')
    .map((char) => Number(char));
const getSum = (digits) =>
  digits.reduce((num, digit) => num + calculateSquare(digit), 0);

let memo = {};
const withMemo = function (n) {
  /**
        NOTES:
            1. We treat the number as a character
            2. We have a potentially infinite loop

        EXAMPLES:
            1. n = 2
                2*2 = 4
                4*4 = 16
                1*1 + 6*6 = 37
                3*3 + 7*7 = 58
                5*5 + 8*8 = 89
                8*8 + 9*9 = 145
                1*1 4*4 5*5 = 42
                4*4 + 2*2 = 20
                2*2 + 0*0 = 4
                 -- cycle
            2. n = 23
                2*2 + 3*3 = 13
                1*1 + 3*3 = 10
                1*1 + 0 = 1
        Steps:
            1. keep a store of what we calculated previously
            2. if a previous number comes up again, we have a cycle
    */
  if (n in memo) return false;

  const digits = getDigits(n);
  const sum = getSum(digits);

  if (sum === 1) {
    memo = {};
    return true;
  }

  memo[n] = sum;
  return withMemo(sum);
};

const withTwoPointers = (n) => {
    let slow = n;
    let fast = getSum(getDigits(n));

    while (slow !== fast) {
        // this will either terminate in a 1 or 
        fast = getSum(getDigits(fast))
        fast = getSum(getDigits(fast))
        slow = getSum(getDigits(slow))
    }

    return fast === 1;
};

export const isHappyNumber = measurePerformance(withTwoPointers);
