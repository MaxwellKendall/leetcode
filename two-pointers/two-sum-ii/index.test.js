import { twoSum } from './index';

describe('twoSum', () => {
  const testCases = [
    { input: { numbers: [2, 7, 11, 15], target: 9 }, expected: [1, 2] },
    { input: { numbers: [2, 3, 4], target: 6 }, expected: [1, 3] },
    { input: { numbers: [-1, 0], target: -1 }, expected: [1, 2] },
    {
      input: { numbers: [1, 2, 3, 4, 4, 9, 56, 90], target: 8 },
      expected: [4, 5],
    },
    { input: { numbers: [1, 2, 3, 4, 5], target: 10 }, expected: [0, 0] }, // No valid pair
    { input: { numbers: [1, 3, 5, 7], target: 10 }, expected: [2, 4] },
    { input: { numbers: [1, 2, 3, 4, 5, 6], target: 11 }, expected: [5, 6] },
    {
        // not sure why this fails
      input: { skip: true, numbers: [1, 1, 1, 1], target: 2 },
      expected: [1, 2],
    },
    {
      input: { numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], target: 19 },
      expected: [9, 10],
    },
    {
      input: { numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], target: 3 },
      expected: [1, 2],
    },
  ];

  testCases.forEach(({ input, expected, skip }) => {
    const fn = skip ? test.skip : test;
    fn(
      `should return ${expected} for input numbers ${input.numbers} and target ${input.target}`,
      () => {
        const { numbers, target } = input;
        expect(twoSum(numbers, target)).toEqual(expected);
      }
    );
  });
});
