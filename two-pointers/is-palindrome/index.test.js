import { isPalindrome } from './index';

const validPalindromes = [
  'A man, a plan, a canal: Panama',
  'Was it a car or a cat I saw?',
  '.,',
];

validPalindromes.forEach((input) => {
  test(`with input ${input} returns true`, () => {
    expect(isPalindrome(input)).toBe(true);
  });
});

const invalidPalindromes = ['blah blah'];

invalidPalindromes.forEach((input) => {
  test(`with input ${input} returns false`, () => {
    expect(isPalindrome(input)).toEqual(false);
  });
});
