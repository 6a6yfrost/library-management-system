import { Router } from "express";
import { requireAuth } from "../auth.js";

const router = Router();
const requests = [];
let nextId = 1;

router.post("/", requireAuth, (req, res) => {
  const { bookIds = [] } = req.body;
  if (!Array.isArray(bookIds) || bookIds.length === 0)
    return res.status(400).json({ error: "No books" });

  const request = {
    id: nextId++,
    userId: req.user.sub,
    bookIds,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  requests.push(request);
  res.status(201).json(request);
});

router.get("/mine", requireAuth, (req, res) => {
  res.json(requests.filter((r) => r.userId === req.user.sub));
});

export default router;