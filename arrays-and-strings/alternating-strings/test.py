import pytest
from solution import Solution

test_cases = [
    {
        'name': 'equal length strings',
        'input': {
            'word1': 'abc',
            'word2': 'xyz'
        },
        'expected': 'axbycz'
    },
    {
        'name': 'first word longer',
        'input': {
            'word1': 'abcd',
            'word2': 'xy'
        },
        'expected': 'axbycd'
    },
    {
        'name': 'second word longer',
        'input': {
            'word1': 'ab',
            'word2': 'xyz'
        },
        'expected': 'axbyz'
    },
    {
        'name': 'empty first word',
        'input': {
            'word1': '',
            'word2': 'xyz'
        },
        'expected': 'xyz'
    },
    {
        'name': 'empty second word',
        'input': {
            'word1': 'abc',
            'word2': ''
        },
        'expected': 'abc'
    },
    {
        'name': 'both empty words',
        'input': {
            'word1': '',
            'word2': ''
        },
        'expected': ''
    }
]

@pytest.mark.parametrize("test_case", test_cases)
def test_merge_alternately(test_case):
    solution = Solution()
    result = solution.mergeAlternately(test_case['input']['word1'], test_case['input']['word2'])
    print(f"\nTest: {test_case['name']}")
    print(f"word1: '{test_case['input']['word1']}'")
    print(f"word2: '{test_case['input']['word2']}'")
    print(f"Expected: '{test_case['expected']}', got '{result}'")
    assert result == test_case['expected']
