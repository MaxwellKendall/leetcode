const initialAttempt = (root) => {
  // right side
  const isGreater = (a, b) => a > b;
  // left side
  const isLesser = (a, b) => a < b;

  const dfs = (node, ancestor, comparison) => {
    if (!node) return true;

    if (comparison(node.val, ancestor.val)) {
      return (
        dfs(node.left, node, comparison) && dfs(node.right, node, comparison)
      );
    }

    return false;
  };

  return dfs(root.left, root, isLesser) && dfs(root.right, root, isGreater);
};

const withKnoweldgeOfWhatABSTIs = (root) => {
  // must be greater than lower bound and less than upper bound!
  const isBetween = (num, lowerBound, upperBound) =>
    num > lowerBound && num < upperBound;

  const isValid = (node, lowerBound, upperBound) => {
    if (!node) return true;

    if (isBetween(node.val, lowerBound, upperBound)) {
      const isLesser = isValid(
        node.left,
        lowerBound,
        Math.min(node.val, upperBound)
      );
      const isGreater = isValid(
        node.right,
        Math.max(node.val, lowerBound),
        upperBound
      );
      return isLesser && isGreater;
    }

    return false;
  };

  return isValid(root, -Infinity, Infinity);
};

export const isValidBST = withKnoweldgeOfWhatABSTIs;
