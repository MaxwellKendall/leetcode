import pytest
from solution import fibonacci

test_cases = [
    {
        'name': 'fibonacci of 0',
        'input': 0,
        'expected': 0
    },
    {
        'name': 'fibonacci of 1',
        'input': 1,
        'expected': 1
    },
    {
        'name': 'fibonacci of 2',
        'input': 2,
        'expected': 1
    },
    {
        'name': 'fibonacci of 3',
        'input': 3,
        'expected': 2
    },
    {
        'name': 'fibonacci of 4',
        'input': 4,
        'expected': 3
    },
    {
        'name': 'fibonacci of 5',
        'input': 5,
        'expected': 5
    },
    {
        'name': 'fibonacci of 6',
        'input': 6,
        'expected': 8
    },
    {
        'name': 'fibonacci of 7',
        'input': 7,
        'expected': 13
    },
]

@pytest.mark.parametrize("test_case", test_cases)
def test_fibonacci(test_case):
    result = fibonacci(test_case['input'])
    print(f"fib({test_case['input']}): expected {test_case['expected']}, got {result}")
    assert result == test_case['expected']