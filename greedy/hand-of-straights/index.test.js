import { isNStraightHand } from './index'; // Adjust the path as necessary

const tests = {
  'should return true for hand [1, 2, 3, 6, 2, 3, 4, 7, 8] and groupSize 3': {
    input: { hand: [1, 2, 3, 6, 2, 3, 4, 7, 8], groupSize: 3 },
    expected: true,
    only: false,
  },
  'should return false for hand [1, 2, 3, 4, 5] and groupSize 4': {
    input: { hand: [1, 2, 3, 4, 5], groupSize: 4 },
    expected: false,
    only: false,
  },
  'should return true for hand [1, 2, 3, 4, 5, 6] and groupSize 2': {
    input: { hand: [1, 2, 3, 4, 5, 6], groupSize: 2 },
    expected: true,
    only: false,
  },
  'should return false for hand [1, 2, 3, 4, 5, 6, 7, 8, 9] and groupSize 4': {
    input: { hand: [1, 2, 3, 4, 5, 6, 7, 8, 9], groupSize: 4 },
    expected: false,
    only: false,
  },
  'should return true for hand [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] and groupSize 5':
    {
      input: { hand: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], groupSize: 5 },
      expected: true,
      only: false,
    },
};

describe('isNStraightHand', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const { hand, groupSize } = input;
      const result = isNStraightHand(hand, groupSize);
      expect(result).toBe(expected);
    });
  }
});
