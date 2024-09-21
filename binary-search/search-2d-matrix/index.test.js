describe('searchMatrix', () => {
    const testCases = [
        {
            description: 'should return true when target is in the matrix',
            matrix: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60]
            ],
            target: 3,
            expected: true
        },
        {
            description: 'should return false when target is not in the matrix',
            matrix: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60]
            ],
            target: 13,
            expected: false
        },
        {
            description: 'should return true for target at the beginning of the matrix',
            matrix: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60]
            ],
            target: 1,
            expected: true
        },
        {
            description: 'should return true for target at the end of the matrix',
            matrix: [
                [1, 3, 5, 7],
                [10, 11, 16, 20],
                [23, 30, 34, 60]
            ],
            target: 60,
            expected: true
        }
    ];

    testCases.forEach(({ description, matrix, target, expected }) => {
        test(description, () => {
            expect(searchMatrix(matrix, target)).toBe(expected);
        });
    });
});
