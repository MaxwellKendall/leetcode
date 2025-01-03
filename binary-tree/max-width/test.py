import pytest
from solution import max_width

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

test_cases = [
    {
        'name': 'empty tree',
        'input': None,
        'expected': 0
    },
    {
        'name': 'single node',
        'input': TreeNode(1),
        'expected': 1
    },
    {
        'name': 'perfect binary tree',
        'input': (
            # Creates this tree:
            #     1
            #    / \
            #   2   3
            #  / \ / \
            # 4  5 6  7
            lambda: TreeNode(1,
                TreeNode(2, TreeNode(4), TreeNode(5)),
                TreeNode(3, TreeNode(6), TreeNode(7))
            )
        )(),
        'expected': 4
    },
    {
        'name': 'incomplete tree',
        'input': (
            # Creates this tree:
            #     1
            #    / \
            #   2   3
            #  /     \
            # 4       7
            lambda: TreeNode(1,
                TreeNode(2, TreeNode(4)),
                TreeNode(3, right=TreeNode(7))
            )
        )(),
        'expected': 4
    },
    {
        'name': 'skewed tree',
        'input': (
            # Creates this tree:
            #     1
            #    /
            #   2
            #  /
            # 3
            lambda: TreeNode(1,
                TreeNode(2, TreeNode(3))
            )
        )(),
        'expected': 1
    }
]

@pytest.mark.parametrize("test_case", test_cases)
def test_max_width(test_case):
    result = max_width(test_case['input'])
    print(f"max_width({test_case['name']}): expected {test_case['expected']}, got {result}")
    assert result == test_case['expected']