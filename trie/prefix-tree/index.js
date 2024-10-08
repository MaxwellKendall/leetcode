class PrefixTreeNode {
  constructor() {
    this.children = {};
    this.isWord = false;
  }
}

class PrefixTree {
  constructor() {
    this.root = new PrefixTreeNode();
  }

  /**
   * @param {string} word
   * @return {void}
   */
  insert(word) {
    let node = this.root;

    for (const char of word) {
      const child = node.children[char] || new PrefixTreeNode();
      node.children[char] = child;
      node = child;
    }

    node.isWord = true;
  }

  /**
   * @param {string} word
   * @return {boolean}
   */
  search(word) {
    let node = this.root;

    for (const char of word) {
      const child = node.children[char] || null;

      if (!child) return false;

      node = child;
    }

    return node.isWord;
  }

  /**
   * @param {string} prefix
   * @return {boolean}
   */
  startsWith(prefix) {
    let node = this.root;

    for (const char of prefix) {
      const child = node.children[char] || null;

      if (!child) return false;

      node = child;
    }

    return true;
  }
}
