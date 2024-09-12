import { evaluateReversePolishNotation } from './index'; // Adjust the path as necessary

describe('evaluateReversePolishNotation', () => {
  it.each([
    {
      tokens: ['2', '1', '+', '3', '*'],
      expected: 9,
      description: 'should evaluate ["2", "1", "+", "3", "*"] to 9',
    },
    {
      tokens: ['4', '13', '5', '/', '+'],
      expected: 6,
      description: 'should evaluate ["4", "13", "5", "/", "+"] to 6',
    },
    {
      tokens: [
        '10',
        '6',
        '9',
        '3',
        '+',
        '-11',
        '*',
        '/',
        '*',
        '17',
        '+',
        '5',
        '+',
      ],
      expected: 22,
      description:
        'should evaluate ["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"] to 22',
    },
    {
      tokens: ['3', '4', '+', '2', '*', '7', '/'],
      expected: 2,
      description: 'should evaluate ["3", "4", "+", "2", "*", "7", "/"] to 2',
    },
    {
      tokens: ['2', '3', '*'],
      expected: 6,
      description: 'should evaluate ["2", "3", "*"] to 6',
    },
    {
      tokens: ['5', '1', '2', '+', '4', '*', '+', '3', '-'],
      expected: 14,
      description:
        'should evaluate ["5", "1", "2", "+", "4", "*", "+", "3", "-"] to 14',
    },
  ])('$description', ({ tokens, expected }) => {
    const result = evaluateReversePolishNotation(tokens);
    expect(result).toBe(expected);
  });
});
