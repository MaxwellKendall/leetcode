// COPIED AND PASTED FROM NEETCODE

class DoublyLinkedNode {
  constructor(key, val) {
    this.key = key;
    this.val = val;
    this.prev = null;
    this.next = null;
  }
}

class LRUCache {
  /**
   * @param {number} capacity
   */
  constructor(capacity) {
    this.cap = capacity;
    this.cache = new Map();
    /**
     * NOTE:
     * I am uncertain. Is the left.next and right.prev pointers what makes this all work?
     * For instance, throughout the code we never reference `this.left` during insert or remove.
     * 
     * I assume what must be happening is we have these arbitrary pointers within thel ist that are 
     * coupled to each other. So when we insert a node, 
     */
    this.left = new DoublyLinkedNode(0, 0);
    this.right = new DoublyLinkedNode(0, 0);
    this.left.next = this.right;
    this.right.prev = this.left;
  }

  /**
   * remove
   * @param {Node} node
   * Removes all pointers to this node
   */
  remove(node) {
    const prev = node.prev;
    const nxt = node.next;
    prev.next = nxt;
    nxt.prev = prev;
  }

  /**
   * @param {Node} node
   * Sets the given node as the morst recently used node
   */
  insert(node) {
    const prev = this.right.prev;
    prev.next = node;
    node.prev = prev;
    node.next = this.right;
    this.right.prev = node;
  }

  /**
   * @param {number} key
   * @return {number}
   */
  get(key) {
    if (this.cache.has(key)) {
      const node = this.cache.get(key);
      this.remove(node);
      this.insert(node);
      return node.val;
    }
    return -1;
  }

  /**
   * @param {number} key
   * @param {number} value
   * @return {void}
   */
  put(key, value) {
    if (this.cache.has(key)) {
      this.remove(this.cache.get(key));
    }
    const newNode = new DoublyLinkedNode(key, value);
    this.cache.set(key, newNode);
    this.insert(newNode);

    if (this.cache.size > this.cap) {
      const lru = this.left.next;
      this.remove(lru);
      this.cache.delete(lru.key);
    }
  }
}
