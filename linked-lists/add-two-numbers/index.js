function ListNode(val, next) {
  this.val = val === undefined ? 0 : val;
  this.next = next === undefined ? null : next;
}

export const addTwoNumbers = function (l1, l2) {
  /**
        Steps:
            1. traverse both lists, creating two arrays; each behaving as a stack (last in first out)
            2. pop from both stacks and add sum of numbers to a new list, with any carry over
            3. add sum to the stack, plust any carry over

        OR
            1. traverse both lists, taking the value at n
            2. sum the value of n + any carry over from previous sum
            3. create a new node
            4. 
    */
  const LL = new ListNode();
  let cursor = l1,
    cursor2 = l2,
    carry = 0,
    newList = LL;
  const sums = [];
  while (cursor || cursor2 || carry) {
    const a = cursor?.val ? cursor.val : 0;
    const b = cursor2?.val ? cursor2.val : 0;
    let sum = a + b + carry;
    carry = Math.floor(sum / 10);
    sum = sum % 10;
    newList.next = new ListNode(sum);
    newList = newList.next;
    if (cursor) cursor = cursor.next;
    if (cursor2) cursor2 = cursor2.next;
  }
  return LL.next;
};
