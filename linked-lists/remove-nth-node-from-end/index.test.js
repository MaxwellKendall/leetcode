import { createLinkedList, linkedListToArray } from '../utils';
import { removeNthFromEnd } from './index';

const testCases = [
    {
        input: { list: [1, 2, 3, 4, 5], n: 2 },
        expected: [1, 2, 3, 5]
    },
    {
        input: { list: [1, 2, 3, 4, 5], n: 5 },
        expected: [2, 3, 4, 5]
    },
    {
        input: { list: [1], n: 1 },
        expected: []
    },
    {
        input: { list: [1, 2, 3, 4, 5], n: 1 },
        expected: [1, 2, 3, 4]
    }
];

describe('removeNthFromEnd', () => {
    testCases.forEach(({ input, expected }, index) => {
        test(`test case ${index + 1}`, () => {
            const head = createLinkedList(input.list);
            const result = removeNthFromEnd(head, input.n);
            expect(linkedListToArray(result)).toEqual(expected);
        });
    });
});