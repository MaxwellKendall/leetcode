import { houseRobber } from './index'; // Adjust the path as necessary

const tests = {
  'should return 4 for houses [1, 2, 3, 1]': {
    input: [1, 2, 3, 1],
    expected: 4,
  },
  'should return 12 for houses [2, 7, 9, 3, 1]': {
    input: [2, 7, 9, 3, 1],
    expected: 12,
  },
  'should return 0 for houses []': {
    input: [],
    expected: 0,
  },
  'should return 3 for houses [3]': {
    input: [3],
    expected: 3,
  },
  'should return 10 for houses [1, 2, 3, 4, 5]': {
    input: [1, 2, 3, 4, 5],
    expected: 9,
  },
  'should return 4 for houses [2, 1, 1, 2]': {
    input: [2, 1, 1, 2],
    expected: 4,
  },
};

describe('houseRobber', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const result = houseRobber(input);
      expect(result).toBe(expected);
    });
  }
});
