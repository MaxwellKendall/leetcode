# What is a Linked List?
Linked lists are a non-contiguous data structure. What this means is that 
the data in memory is not stored in sequential addresses of memory.
Instead, each node contains a reference (ie, a pointer) to the next node in the sequence, allowing the nodes to be scattered throughout memory.

## Observations from Problems
1. creating a new linked list requires a "dummy node" and returning the .next value of it:
```javascript
 const head = new ListNode(1);
  let rtrn = head;
  while (cursor1 && cursor2) {
    if (cursor1.val > cursor2.val) {
      rtrn.next = cursor2.next;
      cursor2 = cursor2.next;
    } else {
      rtrn.next = cursor1.next;
      cursor1 = cursor1.next;
    }
    rtrn = rtrn.next;
  }
  if (cursor1) rtrn.next = cursor1;
  if (cursor2) rtrn.next = cusor2;
  return head.next;
```
2. Iterating through a linked list requires mutable variables. This can be confusing, but consider this pattern
```javascript
const iterate = (someLL) => {
    let cursor = someLL;
    while (cursor) {
        console.log(cursor.val);
        cursor = cursor.next;
    }
}
```
And if you want or need to mutate the actual list itself
```javascript
const mutate = (someLL) => {
    let cursor = someLL;
    while (cursor) {
        const next = cursor.next;
        const newNode = createNewNode('xyz');
        cursor.next = newNode;
        console.log(cursor.val);
        cursor = cursor.next;
    }
}
```