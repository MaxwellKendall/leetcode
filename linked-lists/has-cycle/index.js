/**
 * Definition for singly-linked list.
 * function ListNode(val) {
 *     this.val = val;
 *     this.next = null;
 * }
 */

/**
 * @param {ListNode} head
 * @return {boolean}
 */
export const usingMap = function (head) {
  /**
        Steps
        1. declare a cursor to visit each node sequentially
        2. while (cursor) to traverse
        3. keep track of each visited node
        4. on each visit, check if it has already been visited
        5. if it has, there is a cycle
     */

  let cursor = head;
  const visited = {};
  while (cursor) {
    if (visited[cursor.val]) {
      const previousNodes = visited[cursor.val];
      const isNodeVisited = previousNodes.some((n) => n.next === cursor.next);
      if (isNodeVisited) return true;
      visited[cursor.val].push(cursor);
    } else {
      visited[cursor.val] = [cursor];
    }
    cursor = cursor.next;
  }
  return false;
};

export const usingSlowFastPointers = (head) => {
  let slow = head;
  let fast = head;
  
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }

  return false;
}

export const hasCycle = usingSlowFastPointers;