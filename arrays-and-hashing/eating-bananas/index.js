/**
 * @param {number[]} piles
 * @param {number} h
 * @return {number}
 */
export const eatingBananas = function (piles, h) {
  let l = 1,
    r = Math.max(...piles);
  let bph = l;
  while (l <= r) {
    const k = Math.floor((l + r) / 2);
    let totalTime = 0;
    for (let i = 0; i < piles.length; i++) {
      totalTime += Math.ceil(piles[i] / k);
    }

    // we have time left over, lets make k sas small as possible
    if (totalTime <= h) {
      bph = k;
      r = k - 1;
    } else {
      // no time left over, make k bigger
      l = k + 1;
    }
  }
  return bph;
};
