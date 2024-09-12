import { generateParenthesis } from './index'; // Adjust the path as necessary

describe('generateParenthesis', () => {
  it.each([
    {
      n: 3,
      expected: ['((()))', '(()())', '(())()', '()(())', '()()()'],
      description: 'should generate all combinations of 3 pairs of parentheses',
    },
    {
      n: 1,
      expected: ['()'],
      description: 'should generate all combinations of 1 pair of parentheses',
    },
    {
      n: 2,
      expected: ['(())', '()()'],
      description: 'should generate all combinations of 2 pairs of parentheses',
    },
    {
      n: 0,
      expected: [''],
      description: 'should handle edge case with 0 pairs of parentheses',
    },
  ])('$description', ({ n, expected }) => {
    const result = generateParenthesis(n);
    expect(result.sort()).toEqual(expected.sort());
  });
});
