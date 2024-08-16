// Definition for singly-linked list.
function ListNode(val, next) {
  this.val = val === undefined ? 0 : val;
  this.next = next === undefined ? null : next;
}

/**
 * @param {ListNode} list1
 * @param {ListNode} list2
 * @return {ListNode}
 */
export const mergeTwoLists = function (list1, list2) {
  /**
   * Steps:
   * 1. declare the new head and a cursor for updating the nodes in the list
   * 2. iterate through both lists using two cursors
   * 3. until one cursor is exhausted, take the lt value of the two lists
   * 4. increment the cursor associated with the list which had the lt node
   * 5. once a single cursor is exahusted, update
   */
  const mergedListHead = new ListNode();
  let cursor = mergedListHead,
    cursor1 = list1,
    cursor2 = list2;
  while (cursor1 && cursor2) {
    if (cursor1.val <= cursor2.val) {
      cursor.next = cursor1;
      cursor1 = cursor1.next;
    } else {
      cursor.next = cursor2;
      cursor2 = cursor2.next;
    }
    cursor = cursor.next;
  }
  if (cursor1) {
    cursor.next = cursor1;
  } else if (cursor2) {
    cursor.next = cursor2;
  }

  return mergedListHead.next;
};
