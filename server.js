const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ================= DATABASE =================
const db = new sqlite3.Database("./database.db");

// Create tables
db.run(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT,
  password TEXT,
  role TEXT
)
`);

db.run(`
CREATE TABLE IF NOT EXISTS crops (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  price INTEGER,
  seller TEXT
)
`);

// ================= ROUTES =================

// Signup
app.post("/signup", (req, res) => {
  const { username, password, role } = req.body;

  db.run(
    "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
    [username, password, role],
    function (err) {
      if (err) return res.send({ error: err.message });
      res.send({ message: "User created" });
    }
  );
});

// Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.get(
    "SELECT * FROM users WHERE username=? AND password=?",
    [username, password],
    (err, row) => {
      if (row) res.send(row);
      else res.send({ error: "Invalid login" });
    }
  );
});

// Add crop
app.post("/addCrop", (req, res) => {
  const { name, price, seller } = req.body;

  db.run(
    "INSERT INTO crops (name, price, seller) VALUES (?, ?, ?)",
    [name, price, seller],
    function (err) {
      if (err) return res.send({ error: err.message });
      res.send({ message: "Crop added" });
    }
  );
});

// Get crops
app.get("/crops", (req, res) => {
  db.all("SELECT * FROM crops", [], (err, rows) => {
    res.send(rows);
  });
});

// ================= START =================
app.listen(3000, () => console.log("Server running on port 3000"));