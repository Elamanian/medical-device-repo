// server.js
const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

// ====================
// Dummy Inventory Data (10 items)
// ====================
let inventory = [
  { id: 1, name: "Stethoscope", quantity: 5, location: "Storage A" },
  { id: 2, name: "Thermometer", quantity: 10, location: "Storage B" },
  { id: 3, name: "Syringe", quantity: 50, location: "Storage C" },
  { id: 4, name: "Blood Pressure Monitor", quantity: 8, location: "Storage A" },
  { id: 5, name: "Gloves (Box)", quantity: 200, location: "Storage B" },
  { id: 6, name: "Face Mask", quantity: 150, location: "Storage B" },
  { id: 7, name: "Bandage Roll", quantity: 60, location: "Storage C" },
  { id: 8, name: "Oxygen Cylinder", quantity: 4, location: "Storage A" },
  { id: 9, name: "IV Drip Set", quantity: 30, location: "Storage C" },
  { id: 10, name: "Surgical Cap", quantity: 100, location: "Storage B" },
];

// ====================
// Dummy Users Data (5 users)
// ====================
let users = [
  { id: 1, name: "Dr. Alice", role: "Doctor" },
  { id: 2, name: "Nurse Bob", role: "Nurse" },
  { id: 3, name: "Admin Carol", role: "Administrator" },
  { id: 4, name: "Technician Dave", role: "Technician" },
  { id: 5, name: "Pharmacist Eve", role: "Pharmacist" },
];

// ====================
// Dummy Transactions Data (10 transactions)
// ====================
let transactions = [
  {
    id: 1,
    itemId: 1,
    userId: 1,
    quantity: 1,
    type: "issue",
    date: "2025-10-01",
  },
  {
    id: 2,
    itemId: 5,
    userId: 2,
    quantity: 20,
    type: "issue",
    date: "2025-10-02",
  },
  {
    id: 3,
    itemId: 3,
    userId: 4,
    quantity: 5,
    type: "return",
    date: "2025-10-03",
  },
  {
    id: 4,
    itemId: 2,
    userId: 1,
    quantity: 2,
    type: "issue",
    date: "2025-10-04",
  },
  {
    id: 5,
    itemId: 6,
    userId: 3,
    quantity: 50,
    type: "issue",
    date: "2025-10-05",
  },
  {
    id: 6,
    itemId: 8,
    userId: 4,
    quantity: 1,
    type: "issue",
    date: "2025-10-06",
  },
  {
    id: 7,
    itemId: 9,
    userId: 5,
    quantity: 10,
    type: "return",
    date: "2025-10-07",
  },
  {
    id: 8,
    itemId: 4,
    userId: 2,
    quantity: 1,
    type: "issue",
    date: "2025-10-08",
  },
  {
    id: 9,
    itemId: 10,
    userId: 3,
    quantity: 20,
    type: "issue",
    date: "2025-10-09",
  },
  {
    id: 10,
    itemId: 7,
    userId: 5,
    quantity: 10,
    type: "return",
    date: "2025-10-10",
  },
];

// ====================
// Routes
// ====================

// Inventory CRUD
app.get("/items", (req, res) => res.json(inventory));
app.get("/items/:id", (req, res) => {
  const item = inventory.find((i) => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ message: "Item not found" });
  res.json(item);
});
app.post("/items", (req, res) => {
  const newItem = { id: inventory.length + 1, ...req.body };
  inventory.push(newItem);
  res.json(newItem);
});
app.put("/items/:id", (req, res) => {
  const index = inventory.findIndex((i) => i.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Item not found" });
  inventory[index] = { ...inventory[index], ...req.body };
  res.json(inventory[index]);
});
app.delete("/items/:id", (req, res) => {
  inventory = inventory.filter((i) => i.id !== parseInt(req.params.id));
  res.json({ message: "Item deleted successfully" });
});

// Users CRUD
app.get("/users", (req, res) => res.json(users));
app.get("/users/:id", (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});
app.post("/users", (req, res) => {
  const newUser = { id: users.length + 1, ...req.body };
  users.push(newUser);
  res.json(newUser);
});
app.put("/users/:id", (req, res) => {
  const index = users.findIndex((u) => u.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: "User not found" });
  users[index] = { ...users[index], ...req.body };
  res.json(users[index]);
});
app.delete("/users/:id", (req, res) => {
  users = users.filter((u) => u.id !== parseInt(req.params.id));
  res.json({ message: "User deleted successfully" });
});

// Transactions CRUD
app.get("/transactions", (req, res) => res.json(transactions));
app.get("/transactions/:id", (req, res) => {
  const tx = transactions.find((t) => t.id === parseInt(req.params.id));
  if (!tx) return res.status(404).json({ message: "Transaction not found" });
  res.json(tx);
});
app.post("/transactions", (req, res) => {
  const newTx = { id: transactions.length + 1, ...req.body };
  transactions.push(newTx);
  res.json(newTx);
});
app.put("/transactions/:id", (req, res) => {
  const index = transactions.findIndex((t) => t.id === parseInt(req.params.id));
  if (index === -1)
    return res.status(404).json({ message: "Transaction not found" });
  transactions[index] = { ...transactions[index], ...req.body };
  res.json(transactions[index]);
});
app.delete("/transactions/:id", (req, res) => {
  transactions = transactions.filter((t) => t.id !== parseInt(req.params.id));
  res.json({ message: "Transaction deleted successfully" });
});

// ====================
// Start server
// ====================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
