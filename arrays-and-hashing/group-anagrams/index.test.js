import { groupAnagrams } from './index'; // Adjust the path as necessary

describe('groupAnagrams', () => {
  it.each([
    {
      input: ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'],
      expected: [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']],
      description: 'should group anagrams correctly for a typical case',
    },
    {
      input: [''],
      expected: [['']],
      description: 'should handle edge case with a single empty string',
    },
    {
      input: ['a'],
      expected: [['a']],
      description: 'should handle edge case with a single character',
    },
    {
      input: ['', ''],
      expected: [['', '']],
      description: 'should handle edge case with multiple empty strings',
    },
    {
      input: ['abc', 'bca', 'cab', 'cba', 'bac', 'acb'],
      expected: [['abc', 'bca', 'cab', 'cba', 'bac', 'acb']],
      description: 'should group all anagrams together',
    },
    {
      input: ['abc', 'def', 'ghi'],
      expected: [['abc'], ['def'], ['ghi']],
      description: 'should handle case with no anagrams',
    },
  ])('$description', ({ input, expected }) => {
    const result = groupAnagrams(input);
    // Sort the inner arrays and the outer array for comparison
    const sortedResult = result.map((group) => group.sort()).sort();
    const sortedExpected = expected.map((group) => group.sort()).sort();
    expect(sortedResult).toEqual(sortedExpected);
  });
});
