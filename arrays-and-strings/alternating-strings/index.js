export function mergeAlternately(word1, word2) {
  let merged = [];
  for (let i = 0; i < Math.min(word1.length, word2.length); i++) {
    merged.push(word1[i]);
    merged.push(word2[i]);
  }
  merged.push(...word1.slice(word2.length));
  merged.push(...word2.slice(word1.length));
  return merged.join('');
}
