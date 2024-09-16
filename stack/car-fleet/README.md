# [Prompt](https://leetcode.com/problems/car-fleet/)

There are two parts to all of these problems:
1. Identifying the "what"
2. Identifying the "how"
3. Coming up with an implementation for the how

2 and 3 are where my focus really needs to be. Sometimes, a "how" doesn't have an implementation, so there needs to be 
an alarm bell going off when "the how" which I've got in my mind doesnt translate.

This is a really good example of that. Here are my initial notes:
```javascript
    /**
        NOTES:
            1. The key here is that the speed of a car is limited by its position:
                1. This happens when two cards arrive at the same position (position[i] === position[i + 1])
                2. In such a case, both cars can only proceed at Math.min(speed[i], speed[i + 1])
        Questions:
            1. how to progress? we could just decrement the mile
                - time: (target * O(n))
            2. how to get the right logic on each iteration?
                - update the speed array as we go
            3. 

        Steps:
            1. until every car has reached the target
            2. update the position of the car based on
                1. what other cars are currently in that position
                2. the minimum value in speed for each car in that position

        How to implement each step?
            1. use a while loop whose condition reflects every value in position being target
            2. seems like we should have some kind of data structure we can use for this?
                1. a stack?
                2. a hash map would make sense (per usual)
                    - { [mile-marker]: speed }
    */
```

This implementation doesnt really work even from a theoretical standpoint. What I totally neglected was using math and the
advantages of sorting to conclude that we can detect the case of a fleet by looking at the arrival time of each element in 
the array in descending order. 

On my initial approach, we were calculating a bunch of unnecessary details that vastly complicated the problem.