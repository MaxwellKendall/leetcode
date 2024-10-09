function TrieNode() {
  this.children = {};
  this.isWord = false;
}

export var WordDictionary = function () {
  this.root = new TrieNode();
};

/**
 * @param {string} word
 * @return {void}
 */
WordDictionary.prototype.addWord = function (word) {
  let node = this.root;
  for (const char of word) {
    if (char in node.children) {
      node = node.children[char];
    } else {
      const newNode = new TrieNode();
      node.children[char] = newNode;
      node = node.children[char];
    }
  }
  node.isWord = true;
};

const findWithWildcard = (word, i, root) => {
  let node = root;
  let inc = 0;
  for (const char of word.split('').slice(i)) {
    if (char === '.') {
      return Object.values(node.children).some((child) => {
        return findWithWildcard(word, i + inc + 1, child);
      });
    }
    if (node?.children && char in node.children) {
      node = node.children[char];
    } else {
      return false;
    }
    inc += 1;
  }
  return node.isWord;
};

/**
 * @param {string} word
 * @return {boolean}
 */
WordDictionary.prototype.search = function (word) {
  return findWithWildcard(word, 0, this.root);
};

/**
 * Your WordDictionary object will be instantiated and called as such:
 * var obj = new WordDictionary()
 * obj.addWord(word)
 * var param_2 = obj.search(word)
 */
