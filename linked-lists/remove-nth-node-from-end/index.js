//  Definition for singly-linked list.
function ListNode(val, next) {
  this.val = val === undefined ? 0 : val;
  this.next = next === undefined ? null : next;
}
/**
 * @param {ListNode} head
 * @param {number} n
 * @return {ListNode}
 */
export const removeNthFromEnd = function (head, n) {
  /**
        1. the trick is just gonna be returning the head honestly
        2. How to remove an element from a list?
            - node.next = deleted must be replaced with node.next = deleted.next
        Steps
            1. use fast/slow pointers?
            2. when the fast pointer gets to it
    */
  const list = head;
  let slow = head,
    fast = head,
    prev = null;
  let size = 1,
    counter = 1;
  while (slow || fast) {
    if (fast) {
      size += fast.next?.next ? 2 : 1;
      fast = fast.next?.next;
    } else {
      const target = size - n;
      if (counter === target) {
        prev.next = slow.next;
      }
    }
    slow = slow.next;
    prev = slow;
    counter += 1;
  }

  return list;
};
