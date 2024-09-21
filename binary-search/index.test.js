import { searchMatrix } from './index'; // Adjust the path as necessary

describe('searchMatrix', () => {
  it.each([
    // {
    //   matrix: [
    //     [1, 3, 5, 7],
    //     [10, 11, 16, 20],
    //     [23, 30, 34, 60],
    //   ],
    //   target: 3,
    //   expected: true,
    //   description: 'should return true when target 3 is in the matrix',
    // },
    // {
    //   matrix: [[1]],
    //   target: 2,
    //   expected: false,
    //   description: 'should return true when target 3 is in the matrix',
    // },
    {
      matrix: [[1, 1]],
      target: 1,
      expected: true,
      description: 'should return true when target 3 is in the matrix',
    },
  ])('$description', ({ matrix, target, expected }) => {
    const result = searchMatrix(matrix, target);
    expect(result).toBe(expected);
  });
});
