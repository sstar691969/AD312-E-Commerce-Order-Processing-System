
const Order = require("./order");
const LinkedList = require("./linkedList");

const list = new LinkedList();

list.append(new Order(1, "Alice", "Laptop"));
list.append(new Order(2, "Bob", "Phone"));
list.append(new Order(3, "Charlie", "Headphones"));

console.log("Original:");
console.log(list.display());

list.reverse();

console.log("Reversed:");
console.log(list.display());