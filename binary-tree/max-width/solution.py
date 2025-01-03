from test import TreeNode
from collections import deque

def max_width(root: TreeNode) -> int:
    if not root:
        return 0
    
    queue = deque([(root, 1)]) # (node, position, level)
    max_width = 1
    
    while queue:
        node, position = queue.popleft(0)
        next_position = queue[0][1] if queue else 0
    
        max_width = max(max_width, position - next_position + 1)
        
        if node.left:
            # the child nodes have the same position as the parent * 2
            queue.append((node.left, 2 * position))
        if node.right:
            queue.append((node.right, 2 * position + 1))
    
    return max_width
