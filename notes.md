# Notes

## Linked Lists
This data structure is tough for me. It depends on mutating variables. That's what makes it sort of tough. For the `has-cycle` problem,
I can solve this in a different more idiomatic way where you have a "fast" and a "slow" pointer.

- [ ] has-cycle

### Things to Remember
```javascript
// moving the traversal along
cursor = head;
while (cursor) {
    cursor = cursor.next;
}
```

## Two Pointers
- [ ] buy and sell stock

Two pointers is an optimization technique for iterating through parts of an array. You can see in my implementation how I tried to do it and succeeded, but the optimization was not there.