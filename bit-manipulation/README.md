# Notes on Bit Manipulation

- A `bit` or "binary digit" is the smallest unit of information in a computer, either a 1 or a 0, which is used to represent binary data (ie, on/off, true/false)
- A `byte` is a group of 8 bits which can represent 0-255 values (2^8)

Bytes understood under a positional number system where the base is two. This means each position represents either 0 or 2^pos.

![base-two-helper](../static/base-two-helper.png)

The `decimal` number system uses the same positional conventions with the following differences:

- the base of the system is ten rather than two.
- the value at each position can be anything in the set [0-9].

### Base 10

| 10^2 | 10^1 | 10^0 | equals                          |
| ---- | ---- | ---- | ------------------------------- |
| a    | b    | c    | 10^2 _ a + 10^1 _ b + 10^0 \* c |
| 0    | 1    | 0    |
| 0    | 1    | 9    |
| 0    | 2    | 0    |
| 9    | 9    | 9    |

### Base 2

| 2^2 | 2^1 | 2^0 | equals                       |
| --- | --- | --- | ---------------------------- |
| a   | b   | c   | 2^2 _ a + 2^1 _ b + 2^0 \* c |
| 0   | 0   | 1   | 1                            |
| 0   | 1   | 0   | 2                            |
| 0   | 1   | 1   | 3                            |
| 1   | 0   | 0   | 4                            |
| 1   | 0   | 1   | 5                            |
| 1   | 1   | 0   | 6                            |
| 1   | 1   | 1   | 7                            |

## Javascript Operators against Bits

In javascript, we have operators which compare primitive values (either number or BigInt) under their binary representations.

## Bitwise And (&)

This operator returns a number whose binary representation has a `1` in each position where the two operands also have a `1` under their respective binary
representation.

For example:

```javascript
// 9 (base 10)  = 1001 (base 2)
// 14 (base 10) = 1110 (base 2)
14 & 9;
// => 8
// 1000 (base 2) = 8 (base 10)
```

In other words, 14 & 9 share the fourth position in common.

## Bitwise Not (~)

This operator returns a number whose binary representation has a `1` in each position where the operand had a `0`. This results in a lot of signed integers.
For example:

```javascript
const a = 5; // 00000000000000000000000000000101
console.log(~a); // 11111111111111111111111111111010
// Expected output: -6
```

## Bitwise XOR (^)

`xor` is short for the logical assertion `exclusive or` which means to say an `or` operation whose result is true, but given the same inputs an `and` would be false.

An `inclusive or` would be the case where both operands evaluate to true.

For example:

```javascript
const exclusiveOr = (input1, input2) => {
  if (!someCondition(input1) && someCondition(input2)) return true;
  if (someCondition(input1) && !someCondition(input2)) return true;
  return false;
};

const inclusiveOr = (input1, input2) => {
  if (!someCondition(input1) && someCondition(input2)) return true;
  return false;
};
```

In keeping with the pattern above, the `XOR` bitwise operator returns a number whose binary representation contains a `1` in each bit position wherein the
operands binary representation contain an exclusive or 1.

For example:

```javascript
const a = 5; // 101
const b = 3; // 011
console.log(a ^ b); // 110
// Expected output: 6
```

The third and second positions contain an exclusive or 1.
