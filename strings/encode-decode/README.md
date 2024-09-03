# [Prompt](https://neetcode.io/problems/string-encode-and-decode)

Not sure why these tests are failing. Here's an example of the output

```shell
    Expected: "special!@#$%^&*()_+-="
    Received: "special!@#$%^&*()_+-="

      37 |     expect(input.length).toEqual(decoded.length);
      38 |     for (let i = 0; i < input.length; i++) {
    > 39 |         expect(input[i]).toEqual(decoded[i]);
         |                          ^
      40 |     }
      41 |   });
      42 | });
```