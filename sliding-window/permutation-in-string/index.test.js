import { isPermutation } from './index'; // Adjust the path as necessary

describe('checkInclusion', () => {
  it.each([
    // {
    //   s1: 'ab',
    //   s2: 'eidbaooo',
    //   expected: true,
    //   description:
    //     'should return true when "ab" is a permutation of "eidbaooo"',
    // },
    // {
    //   s1: 'ab',
    //   s2: 'eidboaoo',
    //   expected: false,
    //   description:
    //     'should return false when "ab" is not a permutation of "eidboaoo"',
    // },
    {
      s1: 'adc',
      s2: 'dcda',
      expected: true,
      description: 'should return true when "adc" is a permutation of "dcda"',
    },
    // {
    //   s1: 'hello',
    //   s2: 'ooolleoooleh',
    //   expected: false,
    //   description:
    //     'should return false when "hello" is not a permutation of "ooolleoooleh"',
    // },
    // {
    //   s1: '',
    //   s2: 'anything',
    //   expected: true,
    //   description: 'should handle edge case with an empty s1 string',
    // },
    // {
    //   s1: 'anything',
    //   s2: '',
    //   expected: false,
    //   description: 'should handle edge case with an empty s2 string',
    // },
    // {
    //   s1: 'a',
    //   s2: 'a',
    //   expected: true,
    //   description:
    //     'should handle case with single character strings that match',
    // },
    // {
    //   s1: 'a',
    //   s2: 'b',
    //   expected: false,
    //   description:
    //     'should handle case with single character strings that do not match',
    // },
  ])('$description', ({ s1, s2, expected }) => {
    const result = isPermutation(s1, s2);
    expect(result).toBe(expected);
  });
});
