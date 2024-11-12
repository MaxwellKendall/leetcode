import { rotate } from './index'; // Adjust the path as necessary

const tests = {
  'should return [5, 6, 7, 1, 2, 3, 4] for input [1, 2, 3, 4, 5, 6, 7] and k=3':
    {
      input: {
        matrix: [
          [1, 2, 3],
          [4, 5, 6],
          [7, 8, 9],
        ],
      },
      expected: [
        [7, 4, 1],
        [8, 5, 2],
        [9, 6, 3],
      ],
      only: false,
    },
};

describe('rotate', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const { matrix } = input;
      rotate(matrix);
      expect(matrix).toEqual(expected);
    });
  }
});
