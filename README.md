# AD312-E-Commerce-Order-Processing-System
The orders are currently stored in a singly linked list, with the head being the first order received. Your task is to reverse the list so the most recent orders are processed first.


William Anderson

AD312

E-Commerce Order Processing System (Singly Linked List)
Overview

This project simulates an e-commerce order processing system using a singly linked list. Orders are stored in the order they are received, and the system supports reversing the list so that the most recent orders are processed first.

Features
Create an Order class with order details
Implement a singly linked list using a Node structure
Add orders using append()
Display orders using display()
Reverse the linked list using reverse()
Process most recent orders first after reversal
Technologies Used
JavaScript (Node.js)
Jest (for unit testing)
Project Structure
OrderLinkedListProject/
│
├── order.js
├── node.js
├── linkedList.js
├── main.js
├── linkedList.test.js
├── package.json
└── node_modules/
How to Run the Project
1. Install dependencies
npm install
2. Run the program
node main.js
3. Run unit tests
npm test
Order Class Structure

Each order contains:

Order ID (unique identifier)
Customer name
Order details (items purchased)
Core Functions
append(order)

Adds a new order to the end of the linked list.

display()

Returns or prints all orders from head to tail.

reverse()

Reverses the linked list so the last order becomes the first.

Time & Space Complexity
Reverse Function
Time Complexity: O(n)
Space Complexity: O(1)
Why?
Each node is visited once
Only pointer variables are used (no extra memory structures)
Test Cases
Normal Cases
Adding multiple orders
Displaying orders in correct order
Reversing multiple nodes correctly
Edge Cases
Empty list reversal
Single node reversal
Two-node reversal behavior
Example Output
Original Order:
OrderID: 1, Customer: Alice
OrderID: 2, Customer: Bob
OrderID: 3, Customer: Charlie

Reversed Order:
OrderID: 3, Customer: Charlie
OrderID: 2, Customer: Bob
OrderID: 1, Customer: Alice
Author

Student Assignment Project – Linked List Implementation in JavaScript
