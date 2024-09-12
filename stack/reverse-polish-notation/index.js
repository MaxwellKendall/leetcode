/**
 * @param {string[]} tokens
 * @return {number}
 */
export const evaluateReversePolishNotation = function (tokens) {
  /**
        NOTES:
            1. operators come after as a postfix (3, 3 *) = 9
        
        Examples:
         ["2","1","+","3","*"]
         ["2","1","+","3","*"]
             

        Steps
            1. traverse the array
            2. push items to the stack
            3. when you get to an operator, pop two from the stack, apply the operation
            4. update the stack with the value
    */
  const operators = ['+', '-', '*', '/'];
  const stack = [];
  for (let i = 0; i < tokens.length; i++) {
    if (operators.includes(tokens[i])) {
      let value = null;
      const [second, first] = [stack.pop(), stack.pop()];
      if (tokens[i] === '+') {
        value = first + second;
      } else if (tokens[i] === '-') {
        value = first - second;
      } else if (tokens[i] === '*') {
        value = first * second;
      } else if (tokens[i] === '/') {
        const raw = first / second;
        value = raw > 0 ? Math.floor(raw) : Math.ceil(raw);
      }
      stack.push(Number(value));
    } else {
      stack.push(Number(tokens[i]));
    }
  }

  return stack.pop();
};
