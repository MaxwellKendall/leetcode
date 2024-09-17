import { eatingBananas } from './index';

describe('eatingBananas', () => {
    const testCases = {
        'should return 4 when piles are [3, 6, 7, 11] and h is 8': {
            piles: [3, 6, 7, 11],
            h: 8,
            expected: 4,
        },
        'should return 30 when piles are [30, 11, 23, 4, 20] and h is 5': {
            piles: [30, 11, 23, 4, 20],
            h: 5,
            expected: 30,
        },
        'should return 23 when piles are [30, 11, 23, 4, 20] and h is 6': {
            piles: [30, 11, 23, 4, 20],
            h: 6,
            expected: 23,
        },
        'should return 1 when piles are [1, 1, 1, 1] and h is 4': {
            piles: [1, 1, 1, 1],
            h: 4,
            expected: 1,
        },
        'should return 500000000 when piles are [1000000000] and h is 2': {
            piles: [1000000000],
            h: 2,
            expected: 500000000,
        },
        'should return 5 when piles are [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] and h is 10': {
            piles: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
            h: 10,
            expected: 5,
        },
        'should return 3 when piles are [3, 6, 7, 11] and h is 10': {
            piles: [3, 6, 7, 11],
            h: 10,
            expected: 3,
        },
        'should return 11 when piles are [30, 11, 23, 4, 20] and h is 10': {
            piles: [30, 11, 23, 4, 20],
            h: 10,
            expected: 11,
        },
        'should return 11 when piles are [3, 6, 7, 11] and h is 4': {
            piles: [3, 6, 7, 11],
            h: 4,
            expected: 11,
        },
        'should return 30 when piles are [30, 11, 23, 4, 20] and h is 5': {
            piles: [30, 11, 23, 4, 20],
            h: 5,
            expected: 30,
        },
    };

    for (const [description, { piles, h, expected }] of Object.entries(testCases)) {
        test(description, () => {
            expect(eatingBananas(piles, h)).toBe(expected);
        });
    }
});