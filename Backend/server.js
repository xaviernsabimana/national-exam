// ======================= server.js =======================
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bcrypt = require("bcryptjs");

const app = express();

// ================= Middleware =================
app.use(express.json());
app.use(cors());

// ================= Database Connection =================
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "stock_db",
});

db.connect((err) => {
  if (err) {
    console.error("Database connection error:", err);
  } else {
    console.log("Connected to database");
  }
});

// ================= Signup =================
app.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users (username,email,password) VALUES (?,?,?)",
      [username, email, hashedPassword],
      (err, result) => {
        if (err) {
          return res.status(500).json({
            message: "Database error",
          });
        }

        res.status(201).json({
          message: "User registered successfully",
        });
      }
    );
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
});

// ================= Login =================
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, result) => {

      if (err) {
        return res.status(500).json({
          message: "Database error",
        });
      }

      if (result.length === 0) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      const validPassword = await bcrypt.compare(
        password,
        result[0].password
      );

      if (!validPassword) {
        return res.status(401).json({
          message: "Invalid password",
        });
      }

      // Example token
      const token = "sample_token";

      res.status(200).json({
        token,
        message: "Login successful",
      });
    }
  );
});

// ================= STOCK SECTION =================

// Create Stock
app.post("/stock", (req, res) => {
  const { product_name, quantity, price } = req.body;

  db.query(
    "INSERT INTO stock (product_name, quantity, price) VALUES (?,?,?)",
    [product_name, quantity, price],
    (err) => {

      if (err) {
        return res.status(500).json({
          message: "Database error",
        });
      }

      res.json({
        message: "Stock added successfully",
      });
    }
  );
});

// Get All Stock
app.get("/stock", (req, res) => {
  db.query(
    "SELECT * FROM stock",
    (err, result) => {

      if (err) {
        return res.status(500).json({
          message: "Database error",
        });
      }

      res.json(result);
    }
  );
});

// Update Stock
app.put("/stock/:id", (req, res) => {
  const { product_name, quantity, price } = req.body;

  db.query(
    "UPDATE stock SET product_name=?, quantity=?, price=? WHERE id=?",
    [product_name, quantity, price, req.params.id],
    (err) => {

      if (err) {
        return res.status(500).json({
          message: "Database error",
        });
      }

      res.json({
        message: "Stock updated successfully",
      });
    }
  );
});

// Delete Stock
app.delete("/stock/:id", (req, res) => {
  db.query(
    "DELETE FROM stock WHERE id=?",
    [req.params.id],
    (err) => {

      if (err) {
        return res.status(500).json({
          message: "Database error",
        });
      }

      res.json({
        message: "Stock deleted successfully",
      });
    }
  );
});

// ================= STOCK IN SECTION =================

// Create Stock In
app.post("/stockin", (req, res) => {
  const { stock_id, quantity, date } = req.body;

  db.query(
    "INSERT INTO stockin (stock_id, quantity, date) VALUES (?,?,?)",
    [stock_id, quantity, date],
    (err) => {

      if (err) {
        return res.status(500).json({
          message: "Database error",
        });
      }

      db.query(
        "UPDATE stock SET quantity = quantity + ? WHERE id=?",
        [quantity, stock_id],
        (err2) => {

          if (err2) {
            return res.status(500).json({
              message: "Stock update failed",
            });
          }

          res.json({
            message: "Stock in added successfully",
          });
        }
      );
    }
  );
});

// Get Stock In
app.get("/stockin", (req, res) => {
  db.query(
    `SELECT stockin.*, stock.product_name
     FROM stockin
     JOIN stock ON stockin.stock_id = stock.id`,
    (err, result) => {

      if (err) {
        return res.status(500).json({
          message: "Database error",
        });
      }

      res.json(result);
    }
  );
});

// ================= STOCK OUT SECTION =================

// Create Stock Out
app.post("/stockout", (req, res) => {
  const { stock_id, quantity, date } = req.body;

  db.query(
    "INSERT INTO stockout (stock_id, quantity, date) VALUES (?,?,?)",
    [stock_id, quantity, date],
    (err) => {

      if (err) {
        return res.status(500).json({
          message: "Database error",
        });
      }

      db.query(
        "UPDATE stock SET quantity = quantity - ? WHERE id=?",
        [quantity, stock_id],
        (err2) => {

          if (err2) {
            return res.status(500).json({
              message: "Stock update failed",
            });
          }

          res.json({
            message: "Stock out created successfully",
          });
        }
      );
    }
  );
});

// Get Stock Out
app.get("/stockout", (req, res) => {
  db.query(
    `SELECT stockout.*, stock.product_name
     FROM stockout
     JOIN stock ON stockout.stock_id = stock.id`,
    (err, result) => {

      if (err) {
        return res.status(500).json({
          message: "Database error",
        });
      }

      res.json(result);
    }
  );
});

// ================= Start Server =================
app.listen(5000, () => {
  console.log("Server running on port 5000");
});