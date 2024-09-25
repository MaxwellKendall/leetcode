# Notes

## Linked Lists

This data structure is tough for me. It depends on mutating variables. That's what makes it sort of tough. For the `has-cycle` problem,
I can solve this in a different more idiomatic way where you have a "fast" and a "slow" pointer.

- [ ] has-cycle
- [ ] [LRU Cache](linked-lists/lru-cache/README.md)

### Things to Remember

```javascript
// moving the traversal along
cursor = head;
while (cursor) {
  cursor = cursor.next;
}
```

## Two Pointers

- [ ] Easy: [isPalindrome](two-pointers/is-palindrome/README.md)
- [ ] Easy: [buyAndSellStock](two-pointers/buy-sell-stock/README.md)

### Variations: Fast + Slow Pointers

- [ ] medium:

## Stack

- [ ] Medium: [dailyTemperatures](stack/daily-temperatures/README.md)
      Good way to remember previous elements in an array.

## Binary Search

- [ ] Medium: [eatingBananas](binary-search/eating-bananas/README.md)

Anytime a solution is between two obvious minimum and maximums:

## Binary Tree

- [ ] Medium: [level order traversal](binary-tree/level-order-traversal/README.md)
