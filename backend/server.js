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

// Routes
app.get("/equipment", (req, res) => {
  db.query("SELECT * FROM equipment", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

app.get("/suppliers", (req, res) => {
  db.query("SELECT * FROM suppliers", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

app.get("/orders", (req, res) => {
  db.query(
    `SELECT o.id, o.buyer, e.name as equipment, o.quantity, o.total
       FROM orders o
       JOIN equipment e ON o.equipment_id = e.id`,
    (err, results) => {
      if (err) throw err;
      res.json(results);
    }
  );
});
// Add new equipment
app.post("/equipment", (req, res) => {
  const { name, quantity, price } = req.body;
  console.log("Received data:", req.body); // ✅ add this line

  const sql = "INSERT INTO equipment (name, quantity, price) VALUES (?, ?, ?)";
  db.query(sql, [name, quantity, price], (err, result) => {
    if (err) {
      console.error("Error inserting data:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json({ id: result.insertId, name, quantity, price });
  });
});
// Add a new supplier
app.post("/suppliers", (req, res) => {
  const { name, email, phone, address } = req.body;
  const sql =
    "INSERT INTO suppliers (name, email, phone, address) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, email, phone, address], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ id: result.insertId, name, email, phone, address });
  });
});

// Create a new order
app.post("/orders", (req, res) => {
  const { customerName, date, totalItems } = req.body;
  const sql =
    "INSERT INTO orders (customerName, date, totalItems) VALUES (?, ?, ?)";
  db.query(sql, [customerName, date, totalItems], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ id: result.insertId, customerName, date, totalItems });
  });
});

// Delete equipment by ID
app.delete("/equipment/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM equipment WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ message: "Equipment deleted", id });
  });
});
// Update equipment by ID
app.put("/equipment/:id", (req, res) => {
  const { id } = req.params;
  const { name, quantity, price } = req.body;

  const sql =
    "UPDATE equipment SET name = ?, quantity = ?, price = ? WHERE id = ?";
  db.query(sql, [name, quantity, price, id], (err, result) => {
    if (err) {
      console.error("Error updating data:", err);
      return res.status(500).json({ error: "Database error" });
    }
    // optional: check if row was affected
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Equipment not found" });
    }
    res.json({ id, name, quantity, price }); // respond with updated data
  });
});
app.put("/suppliers/:id", (req, res) => {
  const { id } = req.params;
  const { name, contact, email, phone, address } = req.body;
  const sql =
    "UPDATE suppliers SET name = ?, contact = ?, email = ?, phone = ?, address = ? WHERE id = ?";
  db.query(sql, [name, contact, email, phone, address, id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ id: Number(id), name, contact, email, phone, address });
  });
});

// Delete a supplier
app.delete("/suppliers/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM suppliers WHERE id = ?";
  db.query(sql, [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Supplier deleted", id });
  });
});

// ✅ Start the backend server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
