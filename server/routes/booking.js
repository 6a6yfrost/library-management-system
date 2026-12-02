import { Router } from "express";
import { requireAuth } from "../auth.js";

const router = Router();
const bookings = [];
let nextId = 1;

router.post("/", requireAuth, (req, res) => {
  const space = req.body.space ?? req.body.spaceId;
  const { date, startTime, endTime } = req.body;
  if (!space || !date || !startTime || !endTime)
    return res.status(400).json({ error: "Missing fields" });
  if (startTime >= endTime)
    return res.status(400).json({ error: "End time must be after start time" });

  const booking = {
    id: nextId++,
    userId: req.user.sub,
    space, date, startTime, endTime,
    createdAt: new Date().toISOString(),
  };
  bookings.push(booking);
  res.status(201).json(booking);
});

router.get("/mine", requireAuth, (req, res) => {
  res.json(bookings.filter((b) => b.userId === req.user.sub));
});

export default router;