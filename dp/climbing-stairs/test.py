import pytest
from solution import climb_stairs

test_cases = [
    {
        'name': 'one stair',
        'input': 1,
        'expected': 1  # Only one way: (1)
    },
    {
        'name': 'two stairs',
        'input': 2,
        'expected': 2  # Two ways: (1,1) and (2)
    },
    {
        'name': 'three stairs',
        'input': 3,
        'expected': 3  # Three ways: (1,1,1), (1,2), (2,1)
    },
    {
        'name': 'four stairs',
        'input': 4,
        'expected': 5  # Five ways: (1,1,1,1), (1,1,2), (1,2,1), (2,1,1), (2,2)
    },
    {
        'name': 'five stairs',
        'input': 5,
        'expected': 8
    },
]

@pytest.mark.parametrize("test_case", test_cases)
def test_climb_stairs(test_case):
    result = climb_stairs(test_case['input'])
    print(f"Climbing {test_case['input']} stairs: expected {test_case['expected']}, got {result}")
    assert result == test_case['expected']
