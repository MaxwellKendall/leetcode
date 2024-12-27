memo = {}
def fibonacci(n: int) -> int:
    print(f"fibonacci({n})")
    if n in memo:
        return memo[n]
    if n <= 1:
        memo[n] = n
        return n
    memo[n] = fibonacci(n - 1) + fibonacci(n - 2)
    return memo[n]
