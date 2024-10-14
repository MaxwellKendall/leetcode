[Leetcode](https://leetcode.com/problems/pacific-atlantic-water-flow/)
[Neetcode](https://neetcode.io/problems/pacific-atlantic-water-flow)

I solved this against the wrong requirements. The actual requirements make this a
 really interesting problem.

@TODO graphs
```javascript
/**
 * @param {number[][]} heights
 * @return {number[][]}
 */
var pacificAtlantic = function(heights) {
    /**
        canFlow (i, next) heights[i] lte heights[next]

        Always true:
            - last element, first row (pacific: up, atlantic: right)
            - first element, last row (pacific: left, atlantic: down)
        
        Approach: BFS
            1. for each 
                - go right as much as possible
                - go down as much as possible (if true: atlantic is true)
                - go left as much as possible
                - go up as much as possible (if true: pacific is true)
            2. if true, push to new array
            3. return array
    */
    const solution = [];
    const directions = {
        north: [-1, 0], // prev row
        south: [1, 0], //  next row
        east: [0, 1], //   next col
        west: [0, -1] //   prev col
    }

    const canFlow = (r, c, direction) => {
        const [incrementR, incrementC] = directions[direction];
        
        let currR = r, currC = c;
        let prevR = currR, prevC = c;
        while (currR >= 0 && currR < heights.length && currC >= 0 && currC < heights[currR].length) {
            if (heights[currR][currC] <= heights[prevR][prevC]) {
                prevR = currR;
                prevC = currC;
                currR += incrementR;
                currC += incrementC;
            } else {
                return false;
            }
        }
        return true;
    }

    for (let r = 0; r < heights.length; r++) {
        for (let c = 0; c < heights[r].length; c++) {
            const flowsToAtlantic = canFlow(r, c, 'east') || canFlow(r, c, 'south');
            const flowsToPacific = canFlow(r, c, 'north') || canFlow(r, c, 'west');
            if (flowsToAtlantic && flowsToPacific) {
                solution.push([r, c]);
            }
        }
    }
    return solution;
};
```