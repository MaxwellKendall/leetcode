import { islandsAndTreasure } from './index';

const INF = 2147483647; // 2^31 - 1

describe('findTreasure', () => {
  const testCases = [
    {
      name: 'should correctly update a simple 3x3 grid',
      input: [
        [INF, -1, 0, INF],
        [INF, INF, INF, -1],
        [INF, -1, INF, -1],
        [0, -1, INF, INF],
      ],
      expected: [
        [3, -1, 0, 1],
        [2, 2, 1, -1],
        [1, -1, 2, -1],
        [0, -1, 3, 4],
      ],
    },
  ];

  testCases.forEach(({ name, input, expected }) => {
    test(name, () => {
      expect(islandsAndTreasure(input)).toEqual(expected);
    });
  });
});
