[Leetcode](https://leetcode.com/problems/number-of-laser-beams-in-a-bank)
[Neetcode](https://neetcode.io/solutions/number-of-laser-beams-in-a-bank)

```python
def numberOfBeams(self, bank: List[str]) -> int:
    devices_in_prev_row = 0
    total_beams = 0
    for row in bank[::-1]:
        devices_in_row = 0
        for device in row:
            if device == '1':
                devices_in_row += 1
        total_beams += devices_in_prev_row * devices_in_row
        if devices_in_row > 0:
            devices_in_prev_row = devices_in_row
```

The only confusing thing about this one is the requirements; specfically, the second:

1. Devices cannot connect within the same row
2. Devices must connect with the next adjacent row with a device

![Example](./example.png)
