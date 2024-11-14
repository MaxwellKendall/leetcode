import { myPow } from './index'; // Adjust the path as necessary

const tests = {
  'should return 1024 for x=2 and n=10': {
    input: { x: 2, n: 10 },
    expected: 1024,
    only: false,
  },
  'should return 9.261 for x=2.1 and n=3': {
    input: { x: 2.1, n: 3 },
    expected: 9.261,
    only: false,
  },
  'should return 0.25 for x=2 and n=-2': {
    input: { x: 2, n: -2 },
    expected: 0.25,
    only: false,
  },
  'should return 1 for x=1 and n=1000': {
    input: { x: 0.00001, n: 2147483647 },
    expected: 0,
    only: false,
  },
  'should return 1 for x=2 and n=0': {
    input: { x: 2, n: 0 },
    expected: 1,
    only: false,
  },
  'should return 0.5 for x=2 and n=-1': {
    input: { x: 2, n: -1 },
    expected: 0.5,
    only: false,
  },
};

describe('myPow', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const { x, n } = input;
      const result = myPow(x, n);
      expect(result).toBeCloseTo(expected, 5); // Use toBeCloseTo for floating point comparisons
    });
  }
});
