import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../auth.js";

const router = Router();

// In-memory store — swap for your DB (Mongo/Postgres/SQLite) later
const users = [];
let nextId = 1;

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: "Missing fields" });
  if (users.find((u) => u.email === email))
    return res.status(409).json({ error: "Email already registered" });

  const hash = await bcrypt.hash(password, 10);
  const user = { id: nextId++, name, email, password: hash, readingList: [] };
  users.push(user);

  const token = jwt.sign({ sub: user.id, email }, JWT_SECRET, { expiresIn: "7d" });
  res.status(201).json({ access_token: token, user: { id: user.id, name, email } });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign({ sub: user.id, email }, JWT_SECRET, { expiresIn: "7d" });
  // Return readingList so the client can merge the guest list (stretch task)
  res.json({ access_token: token, user: { id: user.id, name: user.name, email }, readingList: user.readingList });
});

// Stretch: persist the merged list back to the account
router.post("/merge-reading-list", (req, res) => {
  // In a real app you'd requireAuth + use req.user.sub
  const { email, bookIds = [] } = req.body;
  const user = users.find((u) => u.email === email);
  if (!user) return res.status(404).json({ error: "Not found" });
  const merged = new Set([...user.readingList, ...bookIds]);
  user.readingList = [...merged];
  res.json({ readingList: user.readingList });
});

export default router;