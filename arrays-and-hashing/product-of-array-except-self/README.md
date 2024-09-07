# [Prompt](https://leetcode.com/problems/product-of-array-except-self/)

This one was tricky. Navigating the array and indexes was tough. I need to come back to this.

## Retrospective
On the original attempt, I was way too imperative in my "steps" description: 

```javascript
  /**
        NOTES:
            1. no division operator
        Steps:
            1. iterate through the array from left to right
            2. as you go, update the product of [0 : i) in a global variable
            3. in a new array, at i, update with the current value of the global var
            4. iterate through the array from right to left
            5. as you go, take the product of [nums.length -1 : i) and multiply it by the previous iterations product at that index
            6. in the array from step 3, at i - 1, update sum the existing value with the current value of the global var
    */
```

Compare that to the description on my second attempt. It is much simpler without being less precise.
```javascript
  /**
        NOTES:
            1. input is always in asc order!

        STEPS:
            1. populate array going left to right, with "product except self" relative to the left positions in the array [0:i)
            2. mutate the array, going right to left, with "product except self" relative to the right positions in the array (i:n-1] * current value
    */
```

## Test Case
Going over a test case in comments like this is very tedious. It is much better to just use a pen and paper!

```javascript
 /**
        nums: [1, 2, 3, 4]

        Part I: Going Left To Right
            First Iteration:
                currentProduct: 1
                rtrn: [1, 1]
                currentProduct: 2

            Second Iteration:
                currentProduct: 2
                rtrn: [1, 1, 2]
                currentProduct: 6
            
            Third Iteration:
                currentProduct: 6
                rtrn: [1, 1, 2, 6]

        Part II: Going Left To Right
            nums: [1, 2, 3, 4]
            rtrn: [1, 1, 2, 6]

            First Iteration:
                currentProduct: 4 
                rtrn: [8, 6]
                currentProduct: 12

            Second Iteration:
                currentProduct: 12
                rtrn: [12, 8, 6]
                currentProduct: 24
            
            Third Iteration:
                currentProduct: 24
                rtrn: [24, 12, 8, 6]
    */

```