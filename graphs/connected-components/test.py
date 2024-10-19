import unittest
from dataclasses import dataclass
from typing import List
from solution import Solution

@dataclass
class TestCase:
    n: int
    edges: List[List[int]]
    expected: int

class TestConnectedComponents(unittest.TestCase):
    def setUp(self):
        self.sol = Solution()
        self.test_cases = [
            TestCase(n=5, edges=[[0, 1], [1, 2], [3, 4]], expected=2),
            TestCase(n=5, edges=[[0, 1], [1, 2], [2, 3], [3, 4]], expected=1),
            TestCase(n=5, edges=[], expected=5),
            TestCase(n=1, edges=[], expected=1),
            TestCase(n=4, edges=[[0, 1], [2, 3]], expected=2),
            TestCase(n=4, edges=[[0, 1], [1, 2], [2, 3]], expected=1),
        ]

    def test_count_components(self):
        for case in self.test_cases:
            with self.subTest(n=case.n, edges=case.edges):
                result = self.sol.countComponents(case.n, case.edges)
                self.assertEqual(result, case.expected)

if __name__ == '__main__':
    unittest.main()