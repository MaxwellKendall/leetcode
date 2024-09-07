# [Prompt](https://leetcode.com/problems/valid-sudoku/)

This problem is just a test for array traversal, basically. The optimal solution here is to utilize a hash set. The resulting data structure for a valid board.

The trick is to convert the matrix position, i.e. [3,3], into some hash key representing:
    1. the column
    2. the row
    3. the subbox

This is easy to do if you consider each subbox as `(0,0), (0,1), (0,2)`.