/**
 * NOTES
 *   1. what kind of special characters do I need to support?
 *       a. only UTF-8 Characters
 *  QUESTIONS
 *    1. Assuming I use a `#` as a delimitter, what can I do to ensure inputs with # are respected?
 *
 *  Steps:
 *   1. for each string, we decide on some convention for representing a word
 *     1a. for exmaple, we use # as a delimitter to represent the boundaries of words
 *   2. If one of those words contains the delimitter as a character, how do we prevent mis-reading that?
 *     2a. we can prevent this by encdoing strings as their charCode value, so that way the delimitter
 *         will never be present, except in its encoded value.
 */

export class Solution {
  /**
   * @param {string[]} strs
   * @returns {string}
   */
  CHARACTER_DELIMITTER = `/`;
  WORD_DELIMITTER = `#`;

  encode(strs) {
    return strs
      .map((s) =>
        s
          .split('')
          .reduce(
            (str, char) =>
              `${str}${this.CHARACTER_DELIMITTER}${char.charCodeAt()}`,
            ``
          )
      )
      .join(this.WORD_DELIMITTER);
  }

  /**
   * @param {string} str
   * @returns {string[]}
   */
  decode(str) {
    return str.split(this.WORD_DELIMITTER).map((s) => {
      return s
        .split(this.CHARACTER_DELIMITTER)
        .map((s) => parseInt(s, 10))
        .reduce((word, char) => `${word}${String.fromCharCode(char)}`, ``);
    });
  }
}
