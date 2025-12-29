class Queue {
  constructor() {
    this.items = {};
    this.front = 0;
    this.rear = 0;
  }

  enqueue(element) {
    this.items[this.rear] = element;
    this.rear++;
  }

  dequeue() {
    const item = this.items[this.front];
    delete this.items[this.front];
    this.front++;
    return item;
  }

  peek() {
    return this.items[this.front];
  }

  size() {
    return this.rear - this.front;
  }

  isEmpty() {
    return this.rear - this.front === 0;
  }

  print() {
    console.log(this.items);
  }
}

const queue = new Queue();
console.log(queue.isEmpty());
queue.enqueue(10);
// console.log(queue.items, queue.front, queue.rear);

queue.enqueue(20);
// console.log(queue.dequeue());
// console.log(queue.items, queue.front, queue.rear)
// queue.enqueue(30);
// console.log(queue.size());
// queue.print();
// console.log(queue.peek());
queue.print();
console.log(queue.dequeue());
queue.print();
console.log(queue.items, queue.front, queue.rear)
console.log(queue.isEmpty());