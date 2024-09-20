function ListNode(val, next, random) {
  this.val = val;
  this.next = next;
  this.random = random;
}

/**
 * @param {_Node} head
 * @return {_Node}
 */
export const doesntWorkWithNonUniqueValues = function (head) {
  /**
        This is perfect. We have a LL which should not be mutated!
        Should be easy enough (unless I am missing something!)

        Steps 
            1. As you iterate, build the new list!
            2. Use two cursors
            3. Return the head of the copied list
    */

  let cursor = head;
  const map = new Map();
  map.set(null, null);
  while (cursor) {
    const { val } = cursor;
    map.set(val, new ListNode(val));
    cursor = cursor.next;
  }

  cursor = head;

  while (cursor) {
    const { val, next, random } = cursor;
    const node = map.get(val);
    node.next = map.get(next?.val || null);
    node.random = map.get(random?.val || null);
    cursor = cursor.next;
  }

  return map.get(head.val);
};

export const solution = (head) => {
  let cursor = head;
  const map = new Map();
  map.set(null, null);
  while (cursor) {
    const { val } = cursor;
    map.set(cursor, new ListNode(val)); // key is a unique hash of the actual node data structure
    cursor = cursor.next;
  }

  cursor = head;

  while (cursor) {
    const { val, next, random } = cursor;
    const node = map.get(cursor);
    node.next = map.get(next);
    node.random = map.get(random);
    cursor = cursor.next;
  }

  return map.get(head);
};

export const copyRandomList = solution;
