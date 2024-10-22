import { findCheapestPrice } from './index'; // Adjust the path as necessary

const tests = {
  'should return 200 for n=3, flights=[[0, 1, 100], [1, 2, 100], [0, 2, 500]], src=0, dst=2, k=1':
    {
      input: {
        n: 3,
        flights: [
          [0, 1, 100],
          [1, 2, 100],
          [0, 2, 500],
        ],
        src: 0,
        dst: 2,
        k: 1,
      },
      expected: 200,
    },
  'should return 500 for n=3, flights=[[0, 1, 100], [1, 2, 100], [0, 2, 500]], src=0, dst=2, k=0':
    {
      input: {
        n: 3,
        flights: [
          [0, 1, 100],
          [1, 2, 100],
          [0, 2, 500],
        ],
        src: 0,
        dst: 2,
        k: 0,
      },
      expected: 500,
    },
  'should return -1 for n=3, flights=[[0, 1, 100], [1, 2, 100]], src=0, dst=2, k=0':
    {
      input: {
        n: 3,
        flights: [
          [0, 1, 100],
          [1, 2, 100],
        ],
        src: 0,
        dst: 2,
        k: 0,
      },
      expected: -1,
    },
  'should return 300 for n=4, flights=[[0, 1, 100], [1, 2, 100], [2, 3, 100], [0, 3, 500]], src=0, dst=3, k=2':
    {
      input: {
        n: 4,
        flights: [
          [0, 1, 100],
          [1, 2, 100],
          [2, 3, 100],
          [0, 3, 500],
        ],
        src: 0,
        dst: 3,
        k: 2,
      },
      expected: 300,
    },
  'should return 500 for n=4, flights=[[0, 1, 100], [1, 2, 100], [2, 3, 100], [0, 3, 500]], src=0, dst=3, k=1':
    {
      input: {
        n: 4,
        flights: [
          [0, 1, 100],
          [1, 2, 100],
          [2, 3, 100],
          [0, 3, 500],
        ],
        src: 0,
        dst: 3,
        k: 1,
      },
      expected: 500,
    },
};

describe('findCheapestPrice', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const { n, flights, src, dst, k } = input;
      const result = findCheapestPrice(n, flights, src, dst, k);
      expect(result).toBe(expected);
    });
  }
});
