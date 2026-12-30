// npm i express mysql2 bcryptjs jsonwebtoken cors dotenv
import "dotenv/config";
import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mysql from "mysql2/promise";

const {
  JWT_SECRET,
  DB_HOST,
  DB_PORT = 3306,
  DB_USER = "root",
  DB_PASSWORD = "",
  DB_NAME = "furniture_db",
  PORT = 4000,
} = process.env;
if (!JWT_SECRET) throw new Error("Set JWT_SECRET in .env");

const db = mysql.createPool({
  host: DB_HOST || "localhost",
  port: Number(DB_PORT),
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  // Online databases need SSL, local MySQL does not
  ssl: DB_HOST && DB_HOST !== "localhost" ? { minVersion: "TLSv1.2" } : undefined,
});

const app = express();
app.use(cors({
  origin: ["http://localhost:5173", "https://furniture-h7ws.onrender.com"],
}));
app.use(express.json());

const session = (u) => ({
  token: jwt.sign({ id: u.id }, JWT_SECRET, { expiresIn: "7d" }),
  user: { id: u.id, full_name: u.full_name, email: u.email },
});

app.post("/api/register", async (req, res) => {
  const { full_name, email, password } = req.body;
  if (!full_name || !email || !password || password.length < 8)
    return res.status(400).json({ message: "Please fill in all fields correctly" });
  try {
    const hash = await bcrypt.hash(password, 10);
    const [r] = await db.execute(
      "INSERT INTO users (full_name, email, password_hash) VALUES (?, ?, ?)",
      [full_name, email, hash]
    );
    res.status(201).json(session({ id: r.insertId, full_name, email }));
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY")
      return res.status(409).json({ message: "This email is already registered" });
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/api/login", async (req, res) => {
  const { email = "", password = "" } = req.body;
  try {
    const [rows] = await db.execute("SELECT * FROM users WHERE email = ?", [email]);
    const u = rows[0];
    if (!u || !(await bcrypt.compare(password, u.password_hash)))
      return res.status(401).json({ message: "Incorrect email or password" });
    res.json(session(u));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Only allow logged-in users
function auth(req, res, next) {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    req.userId = jwt.verify(token, JWT_SECRET).id;
    next();
  } catch {
    res.sendStatus(401);
  }
}

app.get("/api/me", auth, async (req, res) => {
  try {
    const [rows] = await db.execute(
      "SELECT id, full_name, email FROM users WHERE id = ?", [req.userId]
    );
    if (!rows[0]) return res.sendStatus(401);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
});

app.post("/api/wishlist", auth, async (req, res) => {
  const { name, price, image } = req.body;
  try {
    await db.execute(
      "INSERT IGNORE INTO wishlists (user_id, product_name, price, image) VALUES (?, ?, ?, ?)",
      [req.userId, name, price, image]
    );
    res.sendStatus(204);
  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
});

app.delete("/api/wishlist", auth, async (req, res) => {
  try {
    await db.execute(
      "DELETE FROM wishlists WHERE user_id = ? AND product_name = ?",
      [req.userId, req.body.name]
    );
    res.sendStatus(204);
  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
});

app.post("/api/orders", auth, async (req, res) => {
  const { items, address, phone } = req.body;
  if (!items?.length || !address || !phone)
    return res.status(400).json({ message: "Missing order details" });

  let conn;
  try {
    conn = await db.getConnection();
    await conn.beginTransaction();
    const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const [order] = await conn.execute(
      "INSERT INTO orders (user_id, total, shipping_address, phone) VALUES (?, ?, ?, ?)",
      [req.userId, total, address, phone]
    );
    for (const i of items) {
      await conn.execute(
        "INSERT INTO order_items (order_id, product_name, quantity, unit_price) VALUES (?, ?, ?, ?)",
        [order.insertId, i.name, i.qty, i.price]
      );
    }
    await conn.commit();
    res.status(201).json({ orderId: order.insertId });
  } catch (err) {
    await conn?.rollback();
    console.error(err);
    res.status(500).json({ message: "Could not save the order" });
  } finally {
    conn?.release();
  }
});

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message)
    return res.status(400).json({ message: "Please fill in all fields" });
  try {
    await db.execute(
      "INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)",
      [name, email, message]
    );
    res.sendStatus(201);
  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
});

app.get("/api/banners", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM banners ORDER BY sort_order");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
});

app.listen(PORT, () => console.log(`API running on port ${PORT}`));




