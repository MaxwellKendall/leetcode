[Leetcode](https://leetcode.com/problems/course-schedule-ii/description/)
[Neetcode](https://neetcode.io/problems/course-schedule-ii)

@review graphs again, the visited set clearing and setting is confusing me

@takeaways

> This problem actually teaches you what `topological sort` is

@takeaways
The map we use to know the prerequisites for a given course is referred to as the `adjacency list`.

Garbage initial attempt

```javascript
/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {number[]}
 */
var findOrder = function (numCourses, prerequisites) {
  /**
        Approach:
            1. map { [course]: [...prereqs]}
            2. recursive check on each course to confirm its prereqs are also valid
            3. visited set for cycle detection

            4. traverse map to return sequence of courses
    */

  const prereqsByCourse = {};

  for (let i = 0; i < prerequisites.length; i++) {
    const [prereq, prereqOf] = prerequisites[i];
    if (!prereqsByCourse[prereqOf]) {
      prereqsByCourse[prereqOf] = [];
    }
    prereqsByCourse[prereqOf].push(prereq);
  }

  const solution = [];
  const cycle = new Set();
  const confirmedValid = new Set();

  const isValidSequencing = (course) => {
    if (cycle.has(course)) return false;
    if (confirmedValid.has(course)) return true;
    const prereqs = prereqsByCourse[course] || [];

    cycle.add(course);
    for (let i = 0; i < prereqs.length; i++) {
      if (!isValidSequencing(prereqs[i])) return false;
    }

    cycle.delete(course);
    confirmedValid.add(course);
    // solution.push(course);
    solution.unshift(course); // why do I have to use this?
    return true;
  };

  for (let i = 0; i < numCourses; i++) {
    if (!isValidSequencing(i)) return [];
  }
  return solution;
};
```
