/**
 * @param {number} target
 * @param {number[]} position
 * @param {number[]} speed
 * @return {number}
 */
const mine = function (target, position, speed) {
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
  let isEveryCarFinished = false;
  const mileMarkerSpeed = Array.from({ length: target }, () => undefined);
  while (!isEveryCarFinished) {
    for (let i = 0; i < position.length; i++) {
      const incrementAtMile = mileMarkerSpeed[position[i]] || speed[i];
      position[i] += incrementAtMile;
      if (mileMarkerSpeed[i]) {
      }
    }
  }
};

// -- after checking the solution --

const solution = (target, position, speed) => {
  const stack = [];
  // desc order by position
  position
    .map((pos, i) => [pos, speed[i]])
    .sort((a, b) => b[0] - a[0])
    .forEach(([pos, spd]) => {
      const arrivalTime = (target - pos) / spd;
      if (!stack.length) stack.push(arrivalTime);
      const isFleet = stack[stack.length - 1] >= arrivalTime;
      if (!isFleet) stack.push(arrivalTime);
    });

  return stack.length;
};

export const carFleet = mine;
