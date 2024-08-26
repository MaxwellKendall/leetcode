import { canAttendMeetings } from './index'; // Adjust the path as necessary

describe('canAttendMeetings', () => {
  const testCases = [
    {
      input: [
        { start: 0, end: 30 },
        { start: 5, end: 10 },
        { start: 15, end: 20 },
      ],
      expected: false,
      description: 'Example 1: Conflicting intervals',
    },
    {
      input: [
        { start: 5, end: 8 },
        { start: 9, end: 15 },
      ],
      expected: true,
      description: 'Example 2: Non-conflicting intervals',
    },
    {
      input: [
        { start: 0, end: 8 },
        { start: 8, end: 10 },
      ],
      expected: true,
      description:
        'Edge case: End time of one meeting is the start time of another',
    },
    {
      input: [],
      expected: true,
      description: 'Edge case: No intervals',
    },
    {
      input: [{ start: 1, end: 5 }],
      expected: true,
      description: 'Single interval',
    },
    {
      input: [
        { start: 1, end: 5 },
        { start: 5, end: 10 },
        { start: 10, end: 15 },
      ],
      expected: true,
      description: 'Sequential non-overlapping intervals',
    },
    {
      input: [
        { start: 1, end: 5 },
        { start: 4, end: 10 },
        { start: 10, end: 15 },
      ],
      expected: false,
      description: 'Overlapping intervals',
    },
    {
      input: [
        { start: 100, end: 110 },
        { start: 4, end: 10 },
      ],
      expected: true,
      description: 'Unsorted schedule',
    },
  ];

  testCases.forEach(({ input, expected, description }) => {
    test(description, () => {
      expect(canAttendMeetings(input)).toBe(expected);
    });
  });
});
