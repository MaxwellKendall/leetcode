# [Prompt](https://leetcode.com/problems/single-number/) 

The trick here is "with constant memory". We can actually still satisfy this with a map because the map is bounded by the finite 
number of possible keys: [0-9].

However, the optimial solution is to rely upon a operator called [XOR](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_XOR) which 
> returns a number or BigInt whose binary representation has a 1 in each bit position for which the corresponding bits of either but not both operands are 1.

Pretty confusing to me. This is a subject unto itself.