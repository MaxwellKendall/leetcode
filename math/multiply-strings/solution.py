def multiply(num1: str, num2: str) -> str:
    if "0" in [num1, num2]:
        return "0"

    # initialize the result array
    res = [0] * (len(num1) + len(num2))
    
    # reverse the numbers to reflect right to left operation order
    num1, num2 = num1[::-1], num2[::-1]
    for i1 in range(len(num1)):
        for i2 in range(len(num2)):
            # the raw product of the two digits
            digit = int(num1[i1]) * int(num2[i2])
            # the raw product plus the previous carry, if any
            res[i1 + i2] += digit
            # assign excess to the next position
            res[i1 + i2 + 1] += res[i1 + i2] // 10
            # reduce the correct position to its one-digit value
            res[i1 + i2] = res[i1 + i2] % 10

    # reverse the result and remove leading zeros
    res, beg = res[::-1], 0
    while beg < len(res) and res[beg] == 0:
        beg += 1
    res = map(str, res[beg:])
    return "".join(res)