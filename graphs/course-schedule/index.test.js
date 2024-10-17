import { canFinish } from './index'; // Adjust the path as necessary

const tests = {
  'should return true for 2 courses with no cycle': {
    input: { numCourses: 2, prerequisites: [[1, 0]] },
    expected: true,
  },
  'should return false for 2 courses with a cycle': {
    input: {
      numCourses: 2,
      prerequisites: [
        [1, 0],
        [0, 1],
      ],
    },
    expected: false,
  },
  'should return true for 4 courses with no cycle': {
    input: {
      numCourses: 4,
      prerequisites: [
        [1, 0],
        [2, 1],
        [3, 2],
      ],
    },
    expected: true,
  },
  'should return false for 4 courses with a cycle': {
    input: {
      numCourses: 4,
      prerequisites: [
        [1, 0],
        [2, 1],
        [3, 2],
        [1, 3],
      ],
    },
    expected: false,
  },
  'should return true for 1 course with no prerequisites': {
    input: { numCourses: 1, prerequisites: [] },
    expected: true,
  },
};

describe('canFinish', () => {
  for (const [description, { input, expected }] of Object.entries(tests)) {
    it(description, () => {
      const result = canFinish(input.numCourses, input.prerequisites);
      expect(result).toBe(expected);
    });
  }
});
