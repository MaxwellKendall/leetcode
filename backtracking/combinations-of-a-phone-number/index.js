export function firstAttempt(digits) {
  /**
   * string of digits [2-9]
   *
   * Define map { [2-9]: a-z[] }
   *
   * n: entry in digits
   * j: char options for n[i]
   *
   * Steps
   *  1. for each digit
   *  2. iterate over all chars
   *  3. for each char in digit
   *  4. get all possible char variations of other digits
   *     for example: d => [[g], [h], [i]]
   *  5. for each char variation, add the current digit
   *
   * (4) we need to recurse with the following params: fn(digits)
   */
  const lettersByNumber = {
    2: ['a', 'b', 'c'],
    3: ['d', 'e', 'f'],
    4: ['g', 'h', 'i'],
    5: ['j', 'k', 'l'],
    6: ['m', 'n', 'o'],
    7: ['p', 'q', 'r', 's'],
    8: ['t', 'u', 'v'],
    9: ['w', 'x', 'y', 'z'],
  };

  const solution = [];

  const populateSubsets = (digits) => {
    if (digits.length === 1) {
      // all possible variations of a given number [[a], [b], [c]]
      return lettersByNumber[digits[0]].map((c) => [c]);
    }
    for (let i = 0; i < digits.length; i++) {
      const chars = lettersByNumber[digits[i]];
      const otherDigits = [...digits];
      otherDigits.splice(i, 1);
      // get all variations of chars for the other numbers
      const subsets = populateSubsets(otherDigits);

      // for each char, add it to each subset
      for (let j = 0; j < chars.length; j++) {
        subsets.forEach((s) => {
          s.push(chars[j]);
        });
      }
      solution.push([...subsets]);
    }
    return solution;
  };

  populateSubsets(digits);
  // call fn
  return solution;
}

const neetcodeSolution = (digits) => {
  const lettersByNumber = {
    2: ['a', 'b', 'c'],
    3: ['d', 'e', 'f'],
    4: ['g', 'h', 'i'],
    5: ['j', 'k', 'l'],
    6: ['m', 'n', 'o'],
    7: ['p', 'q', 'r', 's'],
    8: ['t', 'u', 'v'],
    9: ['w', 'x', 'y', 'z'],
  };

  const solution = [];

  const populateSubsets = (i, str) => {
    if (str.length === digits.length) {
      solution.push(str);
      return;
    }
    lettersByNumber[digits[i]].forEach((c) => {
      populateSubsets(i + 1, `${str}${c}`);
    });
  };

  if (digits.length) {
    populateSubsets(0, '');
  }
  return solution;
};

export const letterCombinations = firstAttempt;
