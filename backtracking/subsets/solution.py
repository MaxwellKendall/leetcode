def generate_subsets(nums: list[int]) -> list[list[int]]:
    if len(nums) == 0:
        return [[]]
    subsets = generate_subsets(nums[1:])
    res = []
    for subset in subsets:
        # subests which exclude the current element
        res.append(subset)
        # subests which include the current element
        res.append([nums[0]] + subset)
    return res
