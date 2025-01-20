import pytest
from solution import Solution

test_cases = [
    {
        'name': 'empty bank',
        'input': [],
        'expected': 0
    },
    {
        'name': 'no security devices',
        'input': ["000","000","000"],
        'expected': 0
    },
    {
        'name': 'no matching security devices',
        'input': ["000","111","000"],
        'expected': 0
    },
    {
        'name': 'example 1',
        'input': ["011001","000000","010100","001000"],
        'expected': 8
    },
]

@pytest.mark.parametrize("test_case", test_cases)
def test_laser_beams(test_case):
    solution = Solution()
    result = solution.numberOfBeams(test_case['input'])
    print(f"\nTest: {test_case['name']}")
    print(f"Input bank:")
    for row in test_case['input']:
        print(f"  {row}")
    print(f"Expected: {test_case['expected']}, got {result}")
    assert result == test_case['expected']