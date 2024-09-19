/**
 * Definition for singly-linked list.
 */
function ListNode(val, next) {
  this.val = val === undefined ? 0 : val;
  this.next = next === undefined ? null : next;
}
/**
 * @param {ListNode} head
 * @return {void} Do not return anything, modify head in-place instead.
 */
export const reorderList = function (head) {
  /**
        NOTES:
            - it seems like we need to traverse the list backwards and forwards simultaneously
            - how would we get to the end of the list and then make our way backwards?
                - well, first we could reverse the list in a new second list
                - then we could iterate through both lists at the same time and as we go:
                        - in reversed list: set next = node.next
                        - in original list: set next = reversed
                    - we need to update two cursors:
                        - reversed cursor = original.next
                        - current cursor = original.next
    */
  // step 1: reverse list
  let reversedList = new ListNode(head.val, { ...head.next });
  let prev = null;
  while (reversedList) {
    const next = reversedList.next;
    reversedList.next = prev;
    prev = reversedList;
    reversedList = next;
  }
  reversedList = prev;

  // step 2: mutate the original list
  while (reversedList && head) {
    // preserve variables going to be mutated
    const originalReversed = reversedList.next;
    const originalCursor = head.next;
    // the reversed node will be the next, but we want its next to point to the former next of the original
    reversedList.next = head.next;
    head.next = reversedList;
    head = originalCursor;
    reversedList = originalReversed;
  }
  return head;
};
