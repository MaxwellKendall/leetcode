import { reorder } from './index'; // Adjust the path as necessary

describe('reorder', () => {
  const testCases = [
    // moving from right to left
    {
      input: { list: ['a', 'b', 'c', 'd'], startIndex: 3, endIndex: 1 },
      expected: ['a', 'd', 'b', 'c'],
      description: 'Move element from index 3 to index 1',
    },
    {
      input: { list: ['a', 'b', 'c', 'd'], startIndex: 2, endIndex: 0 },
      expected: ['c', 'a', 'b', 'd'],
      description: 'Move element from index 2 to index 0',
    },
    {
      input: { list: ['a', 'b', 'c', 'd'], startIndex: 3, endIndex: 0 },
      expected: ['d', 'a', 'b', 'c'],
      description: 'Move element from index 3 to index 0',
    },
    {
      input: { list: ['a', 'b', 'c', 'd'], startIndex: 2, endIndex: 1 },
      expected: ['a', 'c', 'b', 'd'],
      description: 'Move element from index 2 to index 1',
    },
    {
      input: { list: ['a', 'b', 'c', 'd'], startIndex: 3, endIndex: 2 },
      expected: ['a', 'b', 'd', 'c'],
      description: 'Move element from index 3 to index 2',
    },
    // moving from left to right
    {
      input: { list: ['a', 'b', 'c', 'd'], startIndex: 0, endIndex: 1 },
      expected: ['b', 'a', 'c', 'd'],
      description: 'Move element from index 0 to index 1',
    },
    {
      input: { list: ['a', 'b', 'c', 'd'], startIndex: 0, endIndex: 2 },
      expected: ['b', 'c', 'a', 'd'],
      description: 'Move element from index 0 to index 2',
    },
    {
      input: { list: ['a', 'b', 'c', 'd'], startIndex: 1, endIndex: 3 },
      expected: ['a', 'c', 'd', 'b'],
      description: 'Move element from index 1 to index 3',
    },
    {
      input: { list: ['a', 'b', 'c', 'd'], startIndex: 1, endIndex: 2 },
      expected: ['a', 'c', 'b', 'd'],
      description: 'Move element from index 1 to index 2',
    },
    {
      input: { list: ['a', 'b', 'c', 'd'], startIndex: 2, endIndex: 3 },
      expected: ['a', 'b', 'd', 'c'],
      description: 'Move element from index 2 to index 3',
    },
  ];

  testCases.forEach(({ input, expected, description }) => {
    test(description, () => {
      const { list, startIndex, endIndex } = input;
      expect(reorder(list, startIndex, endIndex)).toEqual(expected);
    });
  });
});
