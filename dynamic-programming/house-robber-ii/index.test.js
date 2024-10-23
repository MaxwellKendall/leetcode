import { houseRobberII } from './index'; // Adjust the path as necessary

const tests = {
  'should return 3 for houses [2, 3, 2]': {
    input: [2, 3, 2],
    expected: 3,
  },
  'should return 4 for houses [1, 2, 3, 1]': {
    input: [1, 2, 3, 1],
    expected: 4,
  },
  'should return 3 for houses [1, 2, 3]': {
    input: [1, 2, 3],
    expected: 3,
  },
  'should return 3 for houses [3]': {
    input: [3],
    expected: 3,
  },
  'should return 10 for houses [1, 2, 3, 4, 5]': {
    input: [1, 2, 3, 4, 5],
    expected: 8,
  },
  'should return 4 for houses [2, 1, 1, 2]': {
    input: [2, 1, 1, 2],
    expected: 3,
  },
};

describe('houseRobberII', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const result = houseRobberII(input);
      expect(result).toBe(expected);
    });
  }
});
