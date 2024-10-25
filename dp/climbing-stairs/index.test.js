import { solution } from './index';

describe('solution', () => {
  const testCases = {
    4: 5,
    5: 8,
    6: 13,
    7: 21,
    8: 34,
    9: 55,
    10: 89,
  };

  Object.entries(testCases).forEach(([input, expected]) => {
    it(`should return ${expected} for n = ${input}`, () => {
      expect(solution(Number(input))).toEqual(expected);
    });
  });
});
