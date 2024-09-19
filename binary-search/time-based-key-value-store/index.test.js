import { TimeMap } from './index';

describe('TimeMap', () => {
    const testCases = [
        {
            description: 'should return the correct value for a given timestamp',
            actions: [
                { method: 'set', args: ['foo', 'bar', 1] },
                { method: 'get', args: ['foo', 1], expected: 'bar' },
                { method: 'get', args: ['foo', 3], expected: 'bar' },
            ],
        },
        {
            description: 'should handle multiple sets and gets correctly',
            actions: [
                { method: 'set', args: ['foo', 'bar', 1] },
                { method: 'set', args: ['foo', 'bar2', 4] },
                { method: 'get', args: ['foo', 4], expected: 'bar2' },
                { method: 'get', args: ['foo', 5], expected: 'bar2' },
            ],
        },
        {
            description: 'should return empty string for non-existent keys',
            actions: [
                { method: 'get', args: ['nonexistent', 1], expected: '' },
            ],
        },
        {
            description: 'should return the latest value before the given timestamp',
            actions: [
                { method: 'set', args: ['foo', 'bar', 1] },
                { method: 'set', args: ['foo', 'bar2', 4] },
                { method: 'get', args: ['foo', 3], expected: 'bar' },
            ],
        },
    ];

    testCases.forEach(({ description, actions }) => {
        test(description, () => {
            const timeMap = new TimeMap();
            actions.forEach(({ method, args, expected }) => {
                const result = timeMap[method](...args);
                if (expected !== undefined) {
                    expect(result).toBe(expected);
                }
            });
        });
    });
});