import { countComponents } from './index'; // Adjust the path as necessary

const tests = {
    'should return 2 for 5 nodes with edges [[0, 1], [1, 2], [3, 4]]': {
        input: { n: 5, edges: [[0, 1], [1, 2], [3, 4]] },
        expected: 2,
    },
    'should return 1 for 5 nodes with edges [[0, 1], [1, 2], [2, 3], [3, 4]]': {
        input: { n: 5, edges: [[0, 1], [1, 2], [2, 3], [3, 4]] },
        expected: 1,
    },
    'should return 5 for 5 nodes with no edges': {
        input: { n: 5, edges: [] },
        expected: 5,
    },
    'should return 1 for 1 node with no edges': {
        input: { n: 1, edges: [] },
        expected: 1,
    },
    'should return 2 for 4 nodes with edges [[0, 1], [2, 3]]': {
        input: { n: 4, edges: [[0, 1], [2, 3]] },
        expected: 2,
    },
    'should return 1 for 4 nodes with edges [[0, 1], [1, 2], [2, 3]]': {
        input: { n: 4, edges: [[0, 1], [1, 2], [2, 3]] },
        expected: 1,
    },
};

describe('countComponents', () => {
    for (const [description, { input, expected }] of Object.entries(tests)) {
        it(description, () => {
            const result = countComponents(input.n, input.edges);
            expect(result).toBe(expected);
        });
    }
});