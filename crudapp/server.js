const db = require("./db");
const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();

const app = express();
app.use(cors());
app.use(express.json()); // Parse JSON bodies

// connect to sqlite database


// test route
app.get("/", (req, res) => {
  res.send("Backend is working 🚀");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

app.post("/api/customers", (req, res) => {
  const { first_name, last_name, phone, email, account_type } = req.body;

  if (!first_name || !last_name || !phone) {
    return res.status(400).json({ error: "First name, last name, and phone are required" });
  }

  const sql = `
    INSERT INTO customers (first_name, last_name, phone, email, account_type)
    VALUES (?, ?, ?, ?, ?)
  `;
  const params = [first_name, last_name, phone, email || null, account_type || "standard"];

  db.run(sql, params, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, ...req.body });
  });
});


app.get("/api/customers", (req, res) => {
  db.all("SELECT * FROM customers ORDER BY id DESC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.get("/api/customers/:id", (req, res) => {
  const { id } = req.params;

  db.get("SELECT * FROM customers WHERE id = ?", [id], (err, customer) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!customer) return res.status(404).json({ error: "Customer not found" });

    db.all("SELECT * FROM addresses WHERE customer_id = ?", [id], (err2, addresses) => {
      if (err2) return res.status(500).json({ error: err2.message });
      res.json({ ...customer, addresses });
    });
  });
});

app.put("/api/customers/:id", (req, res) => {
  const { id } = req.params;
  const { first_name, last_name, phone, email, account_type } = req.body;

  const sql = `
    UPDATE customers
    SET first_name = ?, last_name = ?, phone = ?, email = ?, account_type = ?
    WHERE id = ?
  `;
  const params = [first_name, last_name, phone, email, account_type, id];

  db.run(sql, params, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: "Customer not found" });
    res.json({ id, ...req.body });
  });
});

app.delete("/api/customers/:id", (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM customers WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: "Customer not found" });
    res.json({ message: "Customer deleted successfully" });
  });
});