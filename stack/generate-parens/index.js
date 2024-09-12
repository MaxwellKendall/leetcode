export const generateParenthesis = (n) => {
  /*
        n = 3
        3: "((()))", 2 (
        2: "()(())", 1 ( 
        2: "(())()", 1 (
        1: "(()())", 1 (
        0: "()()()"  0 (

        n = 2
        "()()"
        "(())"

        n = 4
        "()()()()"
        "(()()())"
        
        NOTES:
            1. No nesting = n parens
            2. Single nesting = ( n-1 parens )
            3. n thru n - 1 nesting = n open parens, 

        STEPS:
            1. create the non-nested entry. ()
            2. n open parens
            3. n - x open parens + x normal parens
            4. n - x open parens with x nested parens
    */
  const solution = [];
  const stack = [];

  const populateStack = (openCount, closedCount) => {
    if (openCount === closedCount && openCount === n) {
      solution.push(stack.join(''));
      return;
    }
    if (openCount < n) {
      stack.push('(');
      populateStack(openCount + 1, closedCount);
      stack.pop(); // why do we pop here?
    }
    if (closedCount < openCount) {
      stack.push(')');
      populateStack(openCount, closedCount + 1);
      stack.pop(); // why do we pop here?
    }
  };

  populateStack(0, 0);
  return solution;
};
