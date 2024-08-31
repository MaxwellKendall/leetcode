# Heap/Priority Queue

A `queue` is a data structure which implements the `first in, first out` requirement for popping and pushing elements. In
javascript, this amounts to one of the following implementations:

```javascript
class QueueA {
  /**
   * QueueA implements the FIFO principle of push/pop by
   * adding new elements to the end of the array (via .pop())
   * and remvoing old elements from the start of the array (via .shift())
   */
  constructor(...elements) {
    this.elements = Array.from(elements);
  }

  enqueue(element) {
    this.elements.push(element);
  }
  dequeue() {
    return this.elements.shift();
  }
}
const queue = new QueueA(1, 2, 3, 4);
queue.enqueue(5); // enqueue via append
queue.dequeue(); // dequeue with shift (returns 1)

class QueueB {
  /**
   * QueueB implements the FIFO principle of push/pop by
   * - adding new elements to the start of the array via .unshift()
   * - remvoing old elements from the end of the array (via .pop())
   */
  constructor(...elements) {
    this.elements = Array.from(elements);
  }

  enqueue(element) {
    this.elements.unshift(element);
  }
  dequeue() {
    return this.elements.pop;
  }
}
const queue = [4, 3, 2, 1];
queue.enqueue(5); // enqueue via prepend [5, 4, 3, 2, 1]
queue.dequeue(); // dequeue with pop (1) [5, 4, 3, 2]
```

A `piority queue` applies some additional criteria of greater priority than this simple `FIFO` principle of popping and pushing.

The classic variation of this popping/pushing criteria is `minimum` and `maximum`:

```javascript
const queue = [1, 2, 3, 4, 5];
const dequeueMin = () => {
  const minimumValue = Math.min(queue);
  const indexOfMin = queue.indexOf(minimumValue);
  const min = queue.splice(indexOfMin, 1); // delete 1 element from array at index
  return min;
};
const dequeueMax = () => {
  const maxValue = Math.min(queue);
  const indexOfMax = queue.indexOf(maxValue);
  const max = queue.splice(indexOfMax, 1); // delete 1 element from array at index
  return max;
};
```

## Properties of a Heap

To build a heap we must satisfy the heap structure and order properties.

1. Structure Property - It is a full binary tree (every node has both children), except at the last level
2. Order Property - all descendents should be greater than their ancestors
3. Minimum Node / Maximum Node: Always at the root of the tree

With these properties in place, we implement a heap using an array. This is because we can calculate the inde for every reference (`parent`, `leftChild`, `rightChild`) of a give node.

For example: what are the references for the node at position `i`?

```javascript
const getLeftChild = (i) => {
  return 2 * i;
};
const getRightChild = (i) => {
  getLeftChild(i) + 1;
};

const getParent = (i) => {
  return Math.floor(i / 2);
};
```

## Operations of a Heap
`look up`: O(1).
 - The benefit of a heap is looking up the maximum or minimum value. This can be done in O(1) time. 
 `push/pop`: O(log n)
 - This operation is more complicated, but since we can assume the properties of the heap are in place,
 we can insert and swap elements easily

 ```javascript
class Heap {
    constructor(...elements){
        // remember, heaps are 1 based!
        this.heap = [null, ...elements];
    }

    getParent(i) => Math.floor(i / 2)
    getLeftChild(i) => i * 2;
    getRightChild(i) => this.getLeftChild(i) + 1;

    push(val) {
        this.heap.push(val);
        let i = this.heap.length - 1;
        // remember, parents are always less than their children
        while (i > 1 && this.heap[i] < this.heap[this.getParent(i)]) {
            let tmp = this.heap[i];
            this.heap[i] = this.heap[this.getParent(i)];
            this.heap[this.getParent(i)] = tmp;
            i = this.getParent(i);
        }
    }
    
    /**
     * pop() is more complicated than push because it threatens the
     * structure property.
     * So what we end up doing is counter intutiive.
     */
    pop() {
        const lastLeaf = this.heap.pop();
        // now the order property is messed up, but the structure is still good.
        const root = this.heap[1]; // return this
        this.heap[1] = lastLeaf;
        let i = 1;
        while (this.getLeftChild(i) < this.heap.length) {
            const shouldSwapRightChild = (
                this.getRightChild(i) < this.heap.length && // right child still in bounds
                this.heap[this.getRightChild(i)] <> this.heap[this.getLeftChild(i)] && // left child is greater
                this.heap[this.getParent(i)] > this.heap[this.getRightChild(i)]
            )
            if (shouldSwapRightChild) {
                let tmp = this.heap[i];
                this.heap[this.getRightChild(i)] = tmp;
                this.heap[i] = this.heap[this.getRightChild[i]];
                i = this.getRightChild(i);
            } else if (this.heap[i] > this.heap[this.getLeftChild(i)]) {
                // swap left child
                let tmp = this.heap[i];
                this.heap[this.getLeftChild(i)] = tmp;
                this.heap[i] = this.heap[this.getLeftChild[i]];
                i = this.getLeftChild(i);
            } else {
                break;
            }
        }
        return root;
    }
    /*
     * Converting an array to satisy the min heap requirements
    */
    heapify(arr) {
        // 0-th position is moved to the end
        arr.push(arr[0]);

        this.heap = arr;
        let cur = Math.floor((this.heap.length- 1) / 2);
        while (cur > 0) {
            // Percolate Down
            let i = cur;
            while (this.getLeftChild(i) < this.heap.length) {
                const shouldSwapRightChild = (
                    this.getRightChild(i) < this.heap.length &&
                    this.heap[this.getRightChild(i)] < this.heap[this.getLeftChild(i)] &&
                    this.heap[i] > this.heap[this.getRightChild(i)]
                )
                if (shouldSwapRightChild) {
                    // Swap right child
                    let tmp = this.heap[i];
                    this.heap[i] = this.heap[this.getRightChild(i)];
                    this.heap[this.getRightChild(i)] = tmp;
                    i = this.getRightChild(i);
                } else if (this.heap[i] > this.heap[this.getLeftChild(i)]) {
                    // Swap left child
                    let tmp = this.heap[i];
                    this.heap[i] = this.heap[this.getLeftChild(i)];
                    this.heap[this.getLeftChild(i)]  = tmp;
                    i = this.getLeftChild(i);
                } else {
                    break;
                }
            }
            cur--;
        }
        return;
    }
}
 ```