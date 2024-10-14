import { pacificAtlantic } from './index'; // Adjust the path as necessary

const tests = {
  'should return [[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]] for a given matrix':
    {
      input: [
        [1, 2, 2, 3, 5],
        [3, 2, 3, 4, 4],
        [2, 4, 5, 3, 1],
        [6, 7, 1, 4, 5],
        [5, 1, 1, 2, 4],
      ],
      expected: [
        [0, 4],
        [1, 3],
        [2, 2],
        [3, 0],
        [3, 1],
        [4, 0],
      ],
    },
};

describe('pacificAtlantic', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const result = pacificAtlantic(input);
      expect(result).toEqual(expect.arrayContaining(expected));
      expect(result.length).toBe(expected.length);
    });
  }
});
