import unittest
from solution import multiply  # Adjust the path as necessary

class TestMultiply(unittest.TestCase):
    def test_multiply_positive_numbers(self):
        self.assertEqual(multiply("123", "456"), "56088")

if __name__ == '__main__':
    unittest.main()