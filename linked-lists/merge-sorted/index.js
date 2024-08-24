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
    Note:
    1. the new head of the list will be whichever head.val is smaller
    2. given the nature of a ll, we dont have to create a new data structure
    3. however if we did create a new data structure, that might be good, bc perhaps we dont want to mutate the inputs
    4. given my inclination against mutating inputs, thats what ill do.

    Steps:
    1. create new list (return the newlist.next)
    2. traverse through the lists using two cursors
    3. compare to find the lower value
    4. take the lower value and add it to the list
    5. increment the new list as well as the list with the lower value from step 4
    6. if list1 or 2 is exhausted, append the remainder of the existing list to the newList.next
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
