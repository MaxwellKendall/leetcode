import pytest
from solution import generate_subsets

test_cases = [
    {
        'name': 'basic case',
        'input': [1, 2, 3],
        'expected': [[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]
    },
    {
        'name': 'empty set',
        'input': [],
        'expected': [[]]
    },
    {
        'name': 'single element',
        'input': [1],
        'expected': [[], [1]]
    },
    {
        'name': 'two elements',
        'input': [1, 2],
        'expected': [[], [1], [2], [1, 2]]
    },
    {
        'name': 'negative numbers',
        'input': [-1, 0],
        'expected': [[], [-1], [0], [-1, 0]]
    }
]

@pytest.mark.parametrize("test_case", test_cases)
def test_subsets(test_case):
    result = generate_subsets(test_case['input'])
    assert sorted(result) == sorted(test_case['expected'])

def test_result_length():
    nums = [1, 2, 3, 4]
    result = generate_subsets(nums)
    # Should have 2^n subsets where n is the length of input
    assert len(result) == 2 ** len(nums)  # 2^4 = 16

def test_all_subsets_unique():
    nums = [1, 2, 3]
    result = generate_subsets(nums)
    # Convert each sublist to tuple so it can be used in set
    result_set = {tuple(sorted(s)) for s in result}
    assert len(result) == len(result_set)
