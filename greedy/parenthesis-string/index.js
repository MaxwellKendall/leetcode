/**
 * @param {string} s
 * @return {boolean}
 */
export var checkValidString = function (s) {
  const stack = [];
  for (const char of s) {
    if (char === '(' || char === '*') {
      stack.push(char);
    } else if (stack[stack.length - 1] === ')') {
      stack.pop();
      continue;
    } else {
      // stack[-1] === *
      const wildcards = [];
      while (stack[stack.length - 1] === '*') {
        wildcards.push(stack.pop());
      }
      if (wildcards.length % 2 === 0) {
        stack.push(...wildcards.slice(1));
      } else {
      }
    }
  }
  return stack.length === 0;
};
