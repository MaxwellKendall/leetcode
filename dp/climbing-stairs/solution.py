memo = {}
def climb_stairs(n: int) -> int:
    if n in memo:
        return memo[n]
    if n <= 3:
        memo[n] = n
        return n
    memo[n] = climb_stairs(n - 1) + climb_stairs(n - 2)
    return memo[n]
