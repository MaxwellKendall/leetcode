/**
 * isValid
 * @param s: string
 * @returns whether the string contains matching brackets
 */
export const isValid = function (s) {
  /**
   * Note: using the "last in first out" behavior of a stack, we can easily implement this
   * Steps
   * iterate through the string
   * 1. for each string
   * 2. if it is an opening bracket, we add it to the stack
   * 3. if it is a closing bracket, we pop from the stack
   * 4. if the popped item is not a matching bracket, return false
   * 5. if it is a matched item, continue
   */
  const stack = [];
  const isOpening = (char) => char === '(' || char === '{' || char === '[';
  const isMatchingClose = (char1, char2) => {
    if (char1 === '(') return char2 === ')';
    if (char1 === '{') return char2 === '}';
    if (char1 === '[') return char2 === ']';
    return false;
  };
  for (const char of s) {
    if (isOpening(char)) {
      stack.push(char);
    } else {
      const lastOpenedChar = stack.pop();
      if (!isMatchingClose(lastOpenedChar, char)) {
        return false;
      }
    }
  }
  return stack.length === 0;
};
