import { findOrder } from './index'; // Adjust the path as necessary

const tests = {
  'should return [0, 1] for 2 courses with no cycle': {
    input: { numCourses: 2, prerequisites: [[1, 0]] },
    expected: [0, 1],
  },
  'should return [] for 2 courses with a cycle': {
    input: {
      numCourses: 2,
      prerequisites: [
        [1, 0],
        [0, 1],
      ],
    },
    expected: [],
  },
  'should return [0, 1, 2, 3] for 4 courses with no cycle': {
    input: {
      numCourses: 4,
      prerequisites: [
        [1, 0],
        [2, 1],
        [3, 2],
      ],
    },
    expected: [0, 1, 2, 3],
  },
  'should return [] for 4 courses with a cycle': {
    input: {
      numCourses: 4,
      prerequisites: [
        [1, 0],
        [2, 1],
        [3, 2],
        [1, 3],
      ],
    },
    expected: [],
  },
  'should return [0] for 1 course with no prerequisites': {
    input: { numCourses: 1, prerequisites: [] },
    expected: [0],
  },
};

describe('findOrder', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const result = findOrder(input.numCourses, input.prerequisites);
      expect(result).toEqual(expected);
    });
  }
});
