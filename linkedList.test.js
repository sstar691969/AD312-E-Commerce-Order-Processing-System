
const Order = require("./order");
const LinkedList = require("./linkedList");

test("append multiple orders", () => {
  const list = new LinkedList();

  list.append(new Order(1, "A", "Item1"));
  list.append(new Order(2, "B", "Item2"));

  const result = list.display();

  expect(result.length).toBe(2);
});

test("reverse normal case", () => {
  const list = new LinkedList();

  list.append(new Order(1, "A", "Item1"));
  list.append(new Order(2, "B", "Item2"));
  list.append(new Order(3, "C", "Item3"));

  list.reverse();

  const result = list.display();

  expect(result[0].customer).toBe("C");
});

test("verify order after reverse", () => {
  const list = new LinkedList();

  list.append(new Order(1, "A", "Item1"));
  list.append(new Order(2, "B", "Item2"));

  list.reverse();

  const result = list.display();

  expect(result[0].customer).toBe("B");
});