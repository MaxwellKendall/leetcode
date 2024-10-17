export function canFinish(numCourses, prerequisites) {
  // adjacency list
  const map = {};
  for (let [prereq, course] of prerequisites) {
    if (!map[course]) {
      map[course] = [];
    }
    const neighbors = map[course];
    neighbors.push(prereq);
    map[course] = neighbors;
  }

  const visited = new Set();
  const isCourseValid = (c) => {
    if (visited.has(c)) return false;
    const prereqs = map[c];
    if (!prereqs || !prereqs.length) return true;
    visited.add(c);
    for (let prereq of prereqs) {
      if (!isCourseValid(prereq)) return false;
    }
    visited.delete(c);
    map[c] = [];
    return true;
  };

  for (let c = 0; c < numCourses; c++) {
    // check every course
    if (!isCourseValid(c)) return false;
  }
  return true;
}
