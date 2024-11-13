import { spiralOrder } from './index'; // Adjust the path as necessary

const tests = {
  'should return [1, 2, 3, 6, 9, 8, 7, 4, 5] for input [[1, 2, 3], [4, 5, 6], [7, 8, 9]]':
    {
      input: [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
      ],
      expected: [1, 2, 3, 6, 9, 8, 7, 4, 5],
      only: false,
    },
  'should return [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7] for input [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]':
    {
      input: [
        [1, 2, 3, 4],
        [5, 6, 7, 8],
        [9, 10, 11, 12],
      ],
      expected: [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7],
      only: false,
    },
};

describe('spiralOrder', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const result = spiralOrder(input);
      expect(result).toEqual(expected);
    });
  }
});
