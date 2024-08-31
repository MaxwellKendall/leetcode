import { MaxPriorityQueue } from '@datastructures-js/priority-queue';

export const lastStoneWeight = (stones) => {
  const queue = new MaxPriorityQueue();
  for (const stone of stones) {
    queue.enqueue(stone);
  }

  while (queue.size() > 1) {
    const x = queue.dequeue();
    const y = queue.dequeue();
    if (x > y) {
      queue.enqueue(x - y);
    } else if (y > x) {
      queue.enqueue(y - x);
    }
  }
  if (queue.size() === 1) return queue.dequeue();
  return 0;
};
