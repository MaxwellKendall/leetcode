export const reverseLinkedList = (head) => {
  /**
   * NOTE:
   * We are given the head, which to reverse a linked list means
   * the head should become the tail
   * Here is what a linked list looks like in JS:
   * {
   *    val: 1,
   *    next: {
   *      val: 2,
   *      next: {
   *        val: 3,
   *        next: {
   *          val: 4,
   *          next: {
   *            val: 5,
   *             next: null
   *          }
   *        }
   *     }
   *   }
   * }
   * In a better language with pointers, instead of a huge nested object, it would look just like simple
   * objects where the next value is a pointer to the location in memory of another object with the same shape.
   * 
   * Steps
   * 1. set the head to the tail (head.next = null)
   * 2. traverse each node sequentially and replace .next with the previously visited node
   * 3. return the previously visited node which will be the last node in the original sequence
   * but the head of the new sequence
  */
  let cursor = head;
  let prev = null;
  while (cursor) {
    const next = cursor.next;
    cursor.next = prev;
    prev = cursor;
    cursor = next;
  }
  return prev;
}