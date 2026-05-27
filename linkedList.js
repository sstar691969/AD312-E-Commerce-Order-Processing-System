
const Node = require("./node");

class LinkedList {
  constructor() {
    this.head = null;
  }

  // append order
  append(order) {
    const newNode = new Node(order);

    if (!this.head) {
      this.head = newNode;
      return;
    }

    let current = this.head;
    while (current.next) {
      current = current.next;
    }

    current.next = newNode;
  }

  // display list
  display() {
    let current = this.head;
    const result = [];

    while (current) {
      result.push(current.order);
      current = current.next;
    }

    return result;
  }

  // reverse list (IMPORTANT)
  reverse() {
    let prev = null;
    let current = this.head;

    while (current) {
      let next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }

    this.head = prev;
  }
}

module.exports = LinkedList;