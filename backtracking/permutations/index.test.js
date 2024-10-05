import { permute } from './index'; // Adjust the path as necessary

const tests = {
  'should return all permutations for array [1, 2, 3]': {
    input: [1, 2, 3],
    expected: [
      [1, 2, 3],
      [1, 3, 2],
      [2, 1, 3],
      [2, 3, 1],
      [3, 1, 2],
      [3, 2, 1],
    ],
  },
  // 'should return all permutations for array [0, 1]': {
  //   input: [0, 1],
  //   expected: [
  //     [0, 1],
  //     [1, 0],
  //   ],
  // },
  // 'should return all permutations for array [1]': {
  //   input: [1],
  //   expected: [[1]],
  // },
  // 'should return an empty array for an empty input array': {
  //   input: [],
  //   expected: [[]],
  // },
};

describe('permute', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const result = permute(input);
      expect(result).toEqual(expect.arrayContaining(expected));
      expect(result.length).toBe(expected.length);
    });
  }
});
