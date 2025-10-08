const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MySQL connection (for XAMPP)
const db = mysql.createConnection({
  host: "localhost",
  user: "root", // default XAMPP username
  password: "", // XAMPP root has no password by default
  database: "kebele", // your database name
  port: 3306, // XAMPP MySQL default port
});

// ✅ Test database connection
db.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection failed:", err.message);
  } else {
    console.log("✅ Connected to MySQL via XAMPP");
  }
});

// Get all equipment
app.get("/equipment", (req, res) => {
  db.query("SELECT * FROM equipment", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Add new equipment
app.post("/equipment", (req, res) => {
  const { name, quantity, price } = req.body;
  if (!name || !quantity || !price)
    return res.status(400).json({ error: "All fields required" });

  const sql = "INSERT INTO equipment (name, quantity, price) VALUES (?, ?, ?)";
  db.query(sql, [name, quantity, price], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: result.insertId, name, quantity, price });
  });
});

// Update equipment
app.put("/equipment/:id", (req, res) => {
  const { id } = req.params;
  const { name, quantity, price } = req.body;
  const sql =
    "UPDATE equipment SET name = ?, quantity = ?, price = ? WHERE id = ?";
  db.query(sql, [name, quantity, price, id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: Number(id), name, quantity, price });
  });
});

// Delete equipment
app.delete("/equipment/:id", (req, res) => {
  db.query("DELETE FROM equipment WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Equipment deleted", id: Number(req.params.id) });
  });
});

// ---------------- SUPPLIERS ROUTES ----------------

// Get all suppliers
app.get("/suppliers", (req, res) => {
  db.query("SELECT * FROM suppliers", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Add supplier
app.post("/suppliers", (req, res) => {
  const { name, contact, email, phone, address } = req.body;
  const sql =
    "INSERT INTO suppliers (name, contact, email, phone, address) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [name, contact, email, phone, address], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: result.insertId, name, contact, email, phone, address });
  });
});

// Update supplier
app.put("/suppliers/:id", (req, res) => {
  const { id } = req.params;
  const { name, contact, email, phone, address } = req.body;
  const sql =
    "UPDATE suppliers SET name = ?, contact = ?, email = ?, phone = ?, address = ? WHERE id = ?";
  db.query(sql, [name, contact, email, phone, address, id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: Number(id), name, contact, email, phone, address });
  });
});

// Delete supplier
app.delete("/suppliers/:id", (req, res) => {
  db.query("DELETE FROM suppliers WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Supplier deleted", id: Number(req.params.id) });
  });
});

// ---------------- ORDERS ROUTES ----------------

// Get all orders
app.get("/orders", (req, res) => {
  const sql = `
    SELECT id, customer_name, equipment_name, quantity, total_price, equipment_id
    FROM orders
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Add new order
app.post("/orders", (req, res) => {
  const { customer_name, equipment_name, equipment_id, quantity, total_price } =
    req.body;
  if (!customer_name || !equipment_name || !quantity || !total_price)
    return res.status(400).json({ error: "All fields required" });

  const sql = `
    INSERT INTO orders (customer_name, equipment_name, equipment_id, quantity, total_price)
    VALUES (?, ?, ?, ?, ?)
  `;
  db.query(
    sql,
    [
      customer_name,
      equipment_name,
      equipment_id || null,
      quantity,
      total_price,
    ],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({
        id: result.insertId,
        customer_name,
        equipment_name,
        quantity,
        total_price,
        equipment_id,
      });
    }
  );
});

// Update order
app.put("/orders/:id", (req, res) => {
  const { id } = req.params;
  const { customer_name, equipment_name, equipment_id, quantity, total_price } =
    req.body;

  const sql = `
    UPDATE orders
    SET customer_name = ?, equipment_name = ?, equipment_id = ?, quantity = ?, total_price = ?
    WHERE id = ?
  `;
  db.query(
    sql,
    [
      customer_name,
      equipment_name,
      equipment_id || null,
      quantity,
      total_price,
      id,
    ],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({
        id: Number(id),
        customer_name,
        equipment_name,
        quantity,
        total_price,
        equipment_id,
      });
    }
  );
});

// Delete order
app.delete("/orders/:id", (req, res) => {
  db.query("DELETE FROM orders WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Order deleted", id: Number(req.params.id) });
  });
});

// ✅ Start the backend server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
