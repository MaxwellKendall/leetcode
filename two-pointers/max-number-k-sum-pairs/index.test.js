import { maxOperations } from './index'; // Adjust the path as necessary

test('maxOperations should return the correct number of operations', () => {
  expect(maxOperations([1, 2, 3, 4], 5)).toBe(2);
  expect(maxOperations([3, 1, 3, 4, 3], 6)).toBe(1);
  expect(maxOperations([1, 2, 3, 4, 5, 6], 7)).toBe(3);
  expect(maxOperations([1, 1, 1, 1], 2)).toBe(2);
  expect(maxOperations([1, 2, 3, 4, 5], 10)).toBe(0);
  expect(maxOperations([2, 2, 2, 2], 4)).toBe(2);
  expect(maxOperations([], 5)).toBe(0);
});
