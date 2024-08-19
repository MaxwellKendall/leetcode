export class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

// Helper function to create a linked list from an array
export const createLinkedList = (arr) => {
  if (!arr.length) return null;
  let head = new ListNode(arr[0]);
  let current = head;
  for (let i = 1; i < arr.length; i++) {
    current.next = new ListNode(arr[i]);
    current = current.next;
  }
  return head;
};

// Helper function to convert a linked list to an array
export const linkedListToArray = (head) => {
  const arr = [];
  let current = head;
  while (current) {
    arr.push(current.val);
    current = current.next;
  }
  return arr;
};

export function createLinkedListWithCycle(arr, pos = -1, nodesPointingAtCycle = []) {
  if (arr.length === 0) return null;
  const head = new ListNode(arr[0]);
  let current = head;
  let cycleNode = null;

  for (let i = 1; i < arr.length; i++) {
    current.next = new ListNode(arr[i]);
    if (i === pos) {
      cycleNode = current;
    } else if (nodesPointingAtCycle.includes(i)) {
      current.next = cycleNode;
    }
    current = current.next;
  }

  if (pos !== -1) {
    current.next = cycleNode;
  }

  return head;
}