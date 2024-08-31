import { KthLargest } from './index'; // Adjust the path as necessary

describe('KthLargest', () => {
  test('should initialize correctly and return the k-th largest element', () => {
    const kthLargest = new KthLargest(3, [4, 5, 8, 2]);
    expect(kthLargest.add(3)).toBe(4); // [4, 5, 8]
    expect(kthLargest.add(5)).toBe(5); // [5, 5, 8]
    expect(kthLargest.add(10)).toBe(5); // [5, 8, 10]
    expect(kthLargest.add(9)).toBe(8); // [8, 9, 10]
    expect(kthLargest.add(4)).toBe(8); // [8, 9, 10]
  });

  test('should handle edge case with empty initial array', () => {
    const kthLargest = new KthLargest(1, []);
    expect(kthLargest.add(1)).toBe(1); // [1]
    expect(kthLargest.add(-1)).toBe(1); // [1]
    expect(kthLargest.add(2)).toBe(2); // [2]
  });

  test('should handle negative numbers correctly', () => {
    const kthLargest = new KthLargest(2, [-10, -7, -5, -3]);
    expect(kthLargest.add(-6)).toBe(-5); // [-5, -3]
    expect(kthLargest.add(-2)).toBe(-3); // [-3, -2]
    expect(kthLargest.add(-1)).toBe(-2); // [-2, -1]
  });
});
