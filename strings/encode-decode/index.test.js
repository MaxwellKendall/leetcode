import { Solution } from './index'; // Adjust the path as necessary

describe('encode-decode', () => {
  it.each([
    {
      input: ['hello', 'world'],
      description: 'should encode and decode a list of two strings',
    },
    {
      input: ['', ''],
      description: 'should handle edge case with empty strings',
    },
    {
      input: ['a', 'b', 'c'],
      description: 'should handle a list of single character strings',
    },
    {
      input: ['abc', 'def', 'ghi'],
      description: 'should handle a list of multiple character strings',
    },
    {
      input: ['hello world', 'foo bar', 'baz qux'],
      description: 'should handle strings with spaces',
    },
    {
      input: ['', 'non-empty', ''],
      description: 'should handle a mix of empty and non-empty strings',
    },
    {
      input: ['special!@#$%^&*()_+-=', 'characters'],
      description: 'should handle strings with special characters',
    },
  ])('$description', ({ input }) => {
    const solution = new Solution();
    const encoded = solution.encode(input);
    const decoded = solution.decode(encoded);
    expect(input.length).toEqual(decoded.length);
    for (let i = 0; i < input.length; i++) {
        expect(input[i]).toEqual(decoded[i]);
    }
  });
});
