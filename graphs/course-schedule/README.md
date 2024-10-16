[Leetcode](https://leetcode.com/problems/course-schedule/description/)
[Neetcode](https://neetcode.io/problems/course-schedule)

I was trying to be clever. Should have just used what the solution requires which is a hashMap with a visited set.

@TODO graphs : implement solution

Initial Attempt
```javascript
/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {boolean}
 */
var canFinish = function(numCourses, prerequisites) {
    /**
        numCourses: 0 indexed number

        Example: (good)
        [
            [1, 2]
            [3, 4]
            [5, 6]
            [7, 8]
        ]

        Example 2: (good)
        [
            [1, 2]
            [1, 4]
            [1, 6]
            [1, 8]
        ]

        Example 3: (bad)
        [
            [1, 2],
            [1, 3],
            [1, 4],
            [4, 1]
        ] 1 --><-- 4 (undirected)

        Questions:
            1. What data structure is suggested here?
            ---> { [pre-req]: [next, next] }
            ---> this suggests a "directed" graph, where a given node can only point in one direction.
            -----> if a node behaves in an "undirected" manner, this would be invalid.
            2. How to identify bad data?
            ---> course X is a pr to course Y
            -----> course Y is a pr to course X

        Approach: Count # of directed nodes 
            1. Take a 2d array
            2. Iterate through the array
            3. Buid a map

            ^ that would mean it's possible; however, there could be X directed relationships where
            X >= numCourses

            4. Exclude "undirected nodes"
            5. return count of directed nodes, n >= numCourses - 1


        Notes:
            1. instead of a map: [[<all-courses-after-course-0>], [all-courses-after-course-1]]
                Example 3: (bad)
                    [
                        [1, 2],
                        [1, 3],
                        [1, 4],
                        [4, 1]
                    ]
                    [[ ], [2, 3, 4], [ ], [ ], [1]]
                      0       1       2    3    4
                    
                      Assert: array n[i] contains no index j where n[j] also contains [i]
    */
    if (prerequisites.length === 0) {
        return true;
    }
    const invalidCourses = prerequisites
        .reduce((arr, [courseA, courseB]) => {
            if (courseA === courseB) return [...arr, null]; // this is just dumb
            if (arr[courseA] === null || arr[courseB] === null) return arr;
            if (arr[courseB] && arr[courseB].includes(courseA)) {
                // this is an undirectedNode, neither course can be taken.
                arr[courseB] = null;
                arr[courseA] = null;
                return arr;
            }
            const existingPrForCourseA = arr[courseA] || [];
            arr[courseA] = [...existingPrForCourseA, courseB];
            return arr;
        }, [])
        .filter(n => n === null);

    return invalidCourses.length === 0;
};
```