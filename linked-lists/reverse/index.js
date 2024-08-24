export const reverseLinkedList = (head) => {
  {
    /**
    NOTES
    1. the end of a list is 'null'
    2. so what is currently 'null' we want to take the previous node to that, and return it
    3. it's .next pointer was previously `null`, but now should point to the 2nd to last item in the list
        and that item should point to the 3rd last item in the list and so on.

    Steps 
    1. iterate through the list, overwriting the .next value
    2. the new .next value should be the previous nodes value
    3. in the case of 'head' (the first iteration), the previous node value should be assigned to `null` because
        in reversing the list, the head should become the tail
    4. on the second iteration, we set the .next value of the 2nd node to be the previous node (the original head)
    5. and we repeat this process throughout the end of the list.keeping track of the previous value
    6. by the end, the previous variable will be the end of the original list, or the new head
  */

    let cursor = head;
    let previous = null;
    while (cursor) {
      const next = cursor.next;
      cursor.next = previous;
      previous = cursor;
      cursor = next;
    }
    return previous;
  }
};
