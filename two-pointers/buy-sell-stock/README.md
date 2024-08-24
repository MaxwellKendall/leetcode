# [Prompt](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/description/)
This one feels like it could be easy just because the test cases are sort of
like `happy path only`? I'm not sure.

But the trick with this one is to update the day on which you buy the stock (left pointer) only if the day on which you sell (right pointer) is less than the current
buy day.

Then you return the greatest profit through it all, which is conditionally updated
on every iteration, as is the right pointer.