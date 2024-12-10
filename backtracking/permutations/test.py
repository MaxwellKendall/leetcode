import pytest
from solution import permute

test_cases = [
    {
        'name': 'basic case',
        'input': [1, 2, 3],
        'expected': [
            [1, 2, 3], [1, 3, 2],
            [2, 1, 3], [2, 3, 1],
            [3, 1, 2], [3, 2, 1]
        ],
        'sort': True
    },
    {
        'name': 'two elements',
        'input': [1, 2],
        'expected': [[1, 2], [2, 1]],
        'sort': True
    },
    {
        'name': 'single element',
        'input': [1],
        'expected': [[1]],
        'sort': False
    },
    {
        'name': 'negative numbers',
        'input': [-1, 0],
        'expected': [[-1, 0], [0, -1]],
        'sort': True
    }
]

@pytest.mark.parametrize("test_case", test_cases)
def test_permutations(test_case):
    result = permute(test_case['input'])
    if test_case['sort']:
        assert sorted(result) == sorted(test_case['expected'])
    else:
        assert result == test_case['expected']

def test_result_length():
    nums = [1, 2, 3, 4]
    result = permute(nums)
    # Should have n! permutations where n is the length of input
    assert len(result) == 24  # 4! = 24

def test_all_permutations_unique():
    nums = [1, 2, 3]
    result = permute(nums)
    # Convert each sublist to tuple so it can be used in set
    result_set = {tuple(p) for p in result}
    assert len(result) == len(result_set)