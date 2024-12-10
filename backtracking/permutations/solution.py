def permute(nums: list[int]) -> list[list[int]]:
    if len(nums) == 0:
        return [[]]
    perms = permute(nums[1:])
    res = []
    num = nums[0]
    for perm in perms:
        for i in range(len(perm) + 1):
            copy = perm.copy()
            copy.insert(i, num)
            res.append(copy)
    return res
    