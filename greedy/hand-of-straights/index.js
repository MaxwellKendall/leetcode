/**
 * @param {number[]} hand
 * @param {number} groupSize
 * @return {boolean}
 */
export const isNStraightHand = function (hand, groupSize) {
  const isValid = hand.length % groupSize === 0;
  if (!isValid) return false;

  const count = hand.reduce((acc, curr) => {
    acc.set(curr, (acc.get(curr) || 0) + 1);
    return acc;
  }, new Map());

  for (const n of hand) {
    let minimumCard = n;
    // get the minimum card available
    while (count.get(minimumCard - 1) > 0) minimumCard--;

    // construct every hand possible
    while (minimumCard <= n) {
      while (count.get(minimumCard) > 0) {
        for (let i = minimumCard; i < minimumCard + groupSize; i++) {
          if (!count.get(i)) return false;
          // decrement the count
          count.set(i, count.get(i) - 1);
        }
      }
      minimumCard++;
    }
  }

  return true;
};
