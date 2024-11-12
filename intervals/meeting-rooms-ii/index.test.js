import { minMeetingRooms } from './index'; // Adjust the path as necessary

const tests = {
  'should return 2 for intervals [{start: 0, end: 30}, {start: 5, end: 10}, {start: 15, end: 20}]':
    {
      input: [
        { start: 0, end: 30 },
        { start: 5, end: 10 },
        { start: 15, end: 20 },
      ],
      expected: 2,
      only: false,
    },
  'should return 1 for intervals [{start: 7, end: 10}, {start: 2, end: 4}]': {
    input: [
      { start: 7, end: 10 },
      { start: 2, end: 4 },
    ],
    expected: 1,
    only: false,
  },
  'should return 4 for intervals [{start: 1, end: 5}, {start: 2, end: 6}, {start: 3, end: 7}, {start: 4, end: 8}]':
    {
      input: [
        { start: 1, end: 5 },
        { start: 2, end: 6 },
        { start: 3, end: 7 },
        { start: 4, end: 8 },
      ],
      expected: 4,
      only: false,
    },
  'should return 1 for intervals [{start: 1, end: 2}, {start: 2, end: 3}, {start: 3, end: 4}]':
    {
      input: [
        { start: 1, end: 2 },
        { start: 2, end: 3 },
        { start: 3, end: 4 },
      ],
      expected: 1,
      only: false,
    },
  'should return 0 for intervals []': {
    input: [],
    expected: 0,
    only: false,
  },
};

describe('minMeetingRooms', () => {
  for (const [description, { input, expected, ...test }] of Object.entries(
    tests
  )) {
    const testFn = test.only ? it.only : it;
    testFn(description, () => {
      const result = minMeetingRooms(input);
      expect(result).toBe(expected);
    });
  }
});
